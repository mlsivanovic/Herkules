import type { SessionDoc, SessionExerciseDoc, SetRow, TemplateItemRow } from '../types/db'
import type { Change } from './ai'
import type { StoreData } from './store'
import { addDays, todayKey, toDateKey } from './dates'
import { countsForStats } from './metrics'
import { aerobicSecondsInWeek } from './prescription'
import { sessionDurationSeconds } from './sessionDuration'

type Data = Pick<
  StoreData,
  'sessions' | 'aerobicActivities' | 'templates' | 'templateItems' | 'exercises'
>

function rounds(work: SetRow[]) {
  return new Set(work.map((set) => set.round_index ?? set.position)).size
}

function summarize(sessions: SessionDoc[], external: Data['aerobicActivities'], to: string) {
  const from = addDays(to, -6)
  const week = sessions.filter((s) => {
    const day = toDateKey(new Date(s.started_at))
    return day >= from && day <= to
  })
  const seconds = week.reduce((n, s) => n + (sessionDurationSeconds(s) ?? 0), 0)
  return {
    workouts: week.length,
    minutes: Math.round(seconds / 60),
    sets: week.reduce(
      (n, s) =>
        n +
        s.session_exercises.reduce((total, e) => total + rounds(e.sets.filter(countsForStats)), 0),
      0,
    ),
    aerobicMinutes: Math.round(
      aerobicSecondsInWeek({
        sessions: week.map((s) => ({ ...s, planned_date: toDateKey(new Date(s.started_at)) })),
        external,
        from,
        to,
      }) / 60,
    ),
  }
}

function suggestion(item: TemplateItemRow, sets: SetRow[], weighted: boolean): Change | undefined {
  const cap = Math.min(8, item.target_rpe_max ?? 8, 10 - (item.target_rir_min ?? 2))
  const top = item.target_reps_max ?? item.target_reps
  if (!top || sets.some((s) => s.rpe == null || s.rpe > cap || (s.reps ?? 0) < top)) return
  const reason = 'Two complete sessions within the effort target.'
  if (weighted) {
    const increment = item.load_increment_kg
    const load = sets[0].weight_kg
    if (!increment || increment <= 0 || !load || load < (item.target_weight_kg ?? 0)) return
    const kg = Math.round((load + increment) * 100) / 100
    if (kg > load && kg <= 600) return { item, kg, reason }
  } else if ((item.target_reps_min ?? item.target_reps) === top && top < 500) {
    return { item, reps: top + 1, reason }
  }
}

/** Compare recent exposures within a routine slot. Incomplete work breaks a streak. */
export function trainingInsights(data: Data, today = todayKey()) {
  const from = addDays(today, -89)
  const sessions = data.sessions
    .filter((s) => {
      if (s.status !== 'completed') return false
      const day = toDateKey(new Date(s.started_at))
      return day >= from && day <= today
    })
    .sort((a, b) => Date.parse(b.started_at) - Date.parse(a.started_at))
  const slots = new Map<string, SessionExerciseDoc[]>()
  for (const session of sessions) {
    if (session.is_deload) continue
    for (const e of session.session_exercises) {
      if (e.is_warmup || e.uses_backup || !e.template_item_id) continue
      const history = slots.get(e.template_item_id) ?? []
      if (history.length < 4) history.push(e)
      slots.set(e.template_item_id, history)
    }
  }

  const progression: Change[] = []
  const plateaus = new Map<string, { id: string; name: string; count: number }>()
  for (const item of data.templateItems) {
    const history = slots.get(item.id)
    if (!history || history.length < 2 || item.is_warmup || item.block_role !== 'gym') continue
    const exercise = data.exercises.find((e) => e.id === item.exercise_id && !e.is_archived)
    if (!exercise || !['weight_reps', 'reps'].includes(exercise.measurement)) continue
    const weighted = exercise.measurement === 'weight_reps'
    const comparable: SetRow[][] = []
    for (const e of history) {
      const sets = e.sets.filter((s) => !s.is_warmup)
      if (
        e.exercise_id !== exercise.id ||
        e.measurement_snapshot !== exercise.measurement ||
        !sets.length ||
        rounds(sets) !== item.planned_sets ||
        (comparable.length && sets.length !== comparable[0].length) ||
        sets.some(
          (s) =>
            !s.completed_at ||
            !s.reps ||
            (s.weight_kg ?? 0) !== ((comparable[0] ?? sets)[0].weight_kg ?? 0),
        )
      )
        break
      comparable.push(sets)
    }
    if (comparable.length < 2) continue
    const routine = data.templates.find((t) => t.id === item.template_id)
    if (!routine) continue
    const next = suggestion(item, comparable.slice(0, 2).flat(), weighted)
    if (next) {
      if (!routine.locked && !routine.assigned_by) progression.push(next)
      continue
    }
    if (comparable.length < 4) continue
    const totals = comparable.map((sets) => sets.reduce((sum, s) => sum + (s.reps ?? 0), 0))
    if (Math.max(...totals) === totals[3]) {
      plateaus.set(exercise.id, { id: exercise.id, name: exercise.name, count: totals.length })
    }
  }
  return {
    week: summarize(sessions, data.aerobicActivities, today),
    previous: summarize(sessions, data.aerobicActivities, addDays(today, -7)),
    progression,
    plateaus: [...plateaus.values()],
  }
}

export type Target = {
  slot: string
  exercise: string
  sets: number
  reps?: number
  kg?: number
}

/** Persist only prescription values and matching keys. */
export function trackedTargets(changes: Change[]): Target[] {
  return changes.map(({ item, sets, reps, kg }) => ({
    slot: item.id,
    exercise: item.exercise_id,
    sets: sets ?? item.planned_sets,
    reps: reps ?? item.target_reps_min ?? item.target_reps ?? undefined,
    kg: kg ?? item.target_weight_kg ?? undefined,
  }))
}

export function targetProgress(targets: Target[], sessions: SessionDoc[], sinceIso: string) {
  const since = Date.parse(sinceIso)
  const eligible = sessions.filter(
    (s) => s.status === 'completed' && Date.parse(s.started_at) >= since,
  )
  const met = targets.filter((t) =>
    eligible.some((s) =>
      s.session_exercises.some((e) => {
        if (e.uses_backup || e.template_item_id !== t.slot || e.exercise_id !== t.exercise)
          return false
        const work = e.sets.filter((set) => !set.is_warmup)
        return (
          rounds(work) === t.sets &&
          work.every(
            (set) =>
              set.completed_at &&
              (t.kg == null || (set.weight_kg ?? 0) === t.kg) &&
              (t.reps == null || (set.reps ?? 0) >= t.reps),
          )
        )
      }),
    ),
  ).length
  return { met, total: targets.length }
}
