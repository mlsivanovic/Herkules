// Sync transport: push the outbox (idempotent upserts/deletes in FK order),
// then pull the server snapshot and reconcile it into the local mirror.
// Triggered on app start, connectivity regain, focus and after a debounce.
import type { SupabaseClient } from '@supabase/supabase-js'
import type {
  AerobicActivityRow,
  AiEntryRow,
  BodyMeasureRow,
  BodyWeightRow,
  ExerciseRow,
  ProfileRow,
  RecurrenceRuleRow,
  ScheduleItemRow,
  SessionCommentRow,
  SessionDoc,
  SessionExerciseDoc,
  SessionHeartRateRow,
  SessionBlockRow,
  SetRow,
  TemplateItemRow,
  TemplateBlockRow,
  TemplateRow,
  TendonCheckinRow,
  TrainingPlanRow,
  PlanRoutineRow,
} from '../types/db'
import { listOps, removeOps } from './db'
import { planFlush } from './outbox'
import { t } from './i18n'
import { sortByPosition } from './reorder'

export class SyncError extends Error {}

function isMissingRelation(error: { message: string; code?: string } | null): boolean {
  if (!error) return false
  return (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    /session_comments|plan_routines|schema cache/i.test(error.message)
  )
}

/** Only a genuinely absent table, never RLS, FK or constraint errors that mention it. */
function isMissingTable(error: { message: string; code?: string } | null): boolean {
  if (!error) return false
  return error.code === '42P01' || error.code === 'PGRST205' || /schema cache/i.test(error.message)
}

function uniquePlanRoutineRows(rows: Record<string, unknown>[]): Record<string, unknown>[] {
  const best = new Map<string, Record<string, unknown>>()
  for (const row of rows) {
    const key = `${String(row.plan_id)}:${String(row.template_id)}`
    best.set(key, row)
  }
  return [...best.values()]
}

/** Drop client-only / nested fields that PostgREST would reject. */
function sanitizeRow(row: Record<string, unknown>): Record<string, unknown> {
  const {
    session_exercises: _se,
    session_blocks: _sb,
    sets: _sets,
    workout_sets: _ws,
    dirty: _dirty,
    ...rest
  } = row
  return rest
}

/** Push everything queued. Returns the number of flushed ops. */
export async function flushOutbox(client: SupabaseClient): Promise<number> {
  const ops = await listOps()
  if (ops.length === 0) return 0
  const batches = planFlush(ops)
  let removed = 0

  for (const batch of batches) {
    if (batch.kind === 'upsert' && batch.table === 'profiles') {
      // Profiles are created by the auth trigger. Upsert would need INSERT,
      // which is revoked — so we UPDATE the existing row.
      for (const raw of batch.rows) {
        const row = sanitizeRow(raw)
        const id = String(row.id ?? '')
        if (!id) throw new SyncError('Sync failed on profiles: missing id')
        const { error } = await client.from('profiles').update(row).eq('id', id)
        if (error) {
          throw new SyncError(`Sync failed on profiles: ${error.message}`)
        }
      }
    } else if (batch.kind === 'upsert') {
      const onConflict = batch.table === 'plan_routines'
        ? 'plan_id,template_id'
        : batch.table === 'ai_entries' ? 'owner_id,id' : 'id'
      let rows = batch.rows.map(sanitizeRow)
      if (batch.table === 'session_heart_rate') {
        // Older builds could queue rows without valid samples; drop them so they never block sync.
        rows = rows.filter((row) => Array.isArray(row.sample_bpm) && row.sample_bpm.length > 0)
        if (rows.length === 0) {
          await removeOps(batch.seqs)
          removed += batch.seqs.length
          continue
        }
      }
      const payload = batch.table === 'plan_routines' ? uniquePlanRoutineRows(rows) : rows
      const { error } = await client.from(batch.table).upsert(
        payload,
        { onConflict },
      )
      if (error) {
        // Optional tables wait in the outbox until their migrations are applied.
        if ((batch.table === 'session_heart_rate' || batch.table === 'ai_entries') && isMissingTable(error)) continue
        if (
          batch.table === 'workout_sessions' &&
          error.code === '23505' &&
          error.message.includes('uq_sessions_active')
        ) {
          throw new SyncError(t('sync.activeWorkoutConflict'))
        }
        throw new SyncError(`Sync failed on ${batch.table}: ${error.message}`)
      }
    } else {
      const { error } = await client.from(batch.table).delete().in('id', batch.ids)
      if (error) {
        if ((batch.table === 'session_heart_rate' || batch.table === 'ai_entries') && isMissingTable(error)) continue
        throw new SyncError(`Sync failed on ${batch.table}: ${error.message}`)
      }
    }
    // Drop each successful batch immediately so a later failure does not
    // leave already-pushed rows in the outbox (blue "Pending sync" forever
    // while the phone already shows the data).
    await removeOps(batch.seqs)
    removed += batch.seqs.length
  }

  return removed
}

export interface ServerSnapshot {
  profile: ProfileRow | null
  exercises: ExerciseRow[]
  plans: TrainingPlanRow[]
  templates: TemplateRow[]
  planRoutines: PlanRoutineRow[]
  templateItems: TemplateItemRow[]
  templateBlocks: TemplateBlockRow[]
  rules: RecurrenceRuleRow[]
  schedules: ScheduleItemRow[]
  sessions: SessionDoc[]
  bodyWeights: BodyWeightRow[]
  bodyMeasures: BodyMeasureRow[]
  checkins: TendonCheckinRow[]
  aiEntries: AiEntryRow[] | null
  aerobicActivities: AerobicActivityRow[]
  sessionComments: SessionCommentRow[]
  /** Sample count per session with server heart rate; null if the table is missing. */
  heartRateCounts: Map<string, number> | null
}

interface NestedSession
  extends Omit<SessionDoc, 'session_exercises' | 'session_blocks'> {
  session_blocks: SessionBlockRow[] | null
  session_exercises: (Omit<SessionExerciseDoc, 'sets'> & {
    workout_sets: SetRow[]
  })[] | null
}

function normalizeSession(row: NestedSession): SessionDoc {
  return {
    ...row,
    session_blocks: sortByPosition(row.session_blocks ?? []),
    session_exercises: sortByPosition(
      (row.session_exercises ?? []).map((se) => ({
        ...se,
        sets: sortByPosition(se.workout_sets ?? []),
      })),
    ),
  }
}

// A truncated snapshot would delete earlier reviews during reconciliation.
async function fetchAiEntries(client: SupabaseClient, owner: string): Promise<AiEntryRow[] | null> {
  const rows: AiEntryRow[] = []
  while (true) {
    const { data, error } = await client.from('ai_entries').select('*').eq('owner_id', owner)
      .order('id').range(rows.length, rows.length + 199)
    if (isMissingTable(error)) return null
    if (error) throw new SyncError(`Pull failed: ${error.message}`)
    if (!data?.length) return rows
    rows.push(...(data as AiEntryRow[]))
    if (data.length < 200) return rows
  }
}

export async function fetchSnapshot(client: SupabaseClient): Promise<ServerSnapshot> {
  const { data: sessionData } = await client.auth.getSession()
  const uid = sessionData.session?.user.id
  if (!uid) throw new SyncError('Pull failed: not signed in')

  const owned = (column = 'owner_id') => column

  const [
    profileRes,
    exercisesRes,
    plansRes,
    templatesRes,
    rulesRes,
    schedulesRes,
    sessionsRes,
    weightsRes,
    measuresRes,
    checkinsRes,
    aiEntries,
    aerobicRes,
  ] = await Promise.all([
    client.from('profiles').select('*').eq('id', uid).maybeSingle(),
    client.from('exercises').select('*').or(`owner_id.is.null,owner_id.eq.${uid}`).order('name'),
    client.from('training_plans').select('*').eq(owned(), uid).order('created_at'),
    client.from('workout_templates').select('*').eq(owned(), uid).order('created_at'),
    client.from('recurrence_rules').select('*').eq(owned(), uid),
    client.from('schedule_items').select('*').eq(owned(), uid),
    client
      .from('workout_sessions')
      .select('*, session_blocks(*), session_exercises(*, workout_sets(*))')
      .eq(owned(), uid)
      .order('started_at', { ascending: false }),
    client.from('body_weight_entries').select('*').eq(owned(), uid).order('recorded_on', { ascending: false }),
    client.from('body_measure_entries').select('*').eq(owned(), uid).order('recorded_on', { ascending: false }),
    client
      .from('tendon_checkins')
      .select('*')
      .eq(owned(), uid)
      .order('recorded_on', { ascending: false })
      .order('site'),
    fetchAiEntries(client, uid),
    client.from('aerobic_activities').select('*').eq(owned(), uid).order('recorded_on', { ascending: false }),
  ])

  const templates = (templatesRes.data as TemplateRow[]) ?? []
  const templateIds = templates.map((row) => row.id)
  const sessions = (sessionsRes.data as NestedSession[] | null) ?? []
  const sessionIds = sessions.map((row) => row.id)

  const [blocksRes, itemsRes, commentsRes, planRoutinesRes, heartRateRes] = await Promise.all([
    templateIds.length > 0
      ? client.from('template_blocks').select('*').in('template_id', templateIds)
      : Promise.resolve({ data: [], error: null }),
    templateIds.length > 0
      ? client.from('template_items').select('*').in('template_id', templateIds)
      : Promise.resolve({ data: [], error: null }),
    sessionIds.length > 0
      ? client.from('session_comments').select('*').in('session_id', sessionIds).order('created_at')
      : Promise.resolve({ data: [], error: null }),
    client.from('plan_routines').select('*').eq(owned(), uid).order('position'),
    // Counts only: full samples are downloaded on demand by fetchHeartRate.
    client.from('session_heart_rate').select('id, sample_count').eq(owned(), uid),
  ])

  const firstError =
    profileRes.error ??
    exercisesRes.error ??
    plansRes.error ??
    templatesRes.error ??
    rulesRes.error ??
    schedulesRes.error ??
    sessionsRes.error ??
    weightsRes.error ??
    measuresRes.error ??
    checkinsRes.error ??
    aerobicRes.error ??
    blocksRes.error ??
    itemsRes.error ??
    (isMissingRelation(commentsRes.error) ? null : commentsRes.error) ??
    (isMissingRelation(planRoutinesRes.error) ? null : planRoutinesRes.error) ??
    (isMissingTable(heartRateRes.error) ? null : heartRateRes.error)
  if (firstError) throw new SyncError(`Pull failed: ${firstError.message}`)

  return {
    profile: (profileRes.data as ProfileRow | null) ?? null,
    exercises: (exercisesRes.data as ExerciseRow[]) ?? [],
    plans: (plansRes.data as TrainingPlanRow[]) ?? [],
    templates,
    planRoutines: isMissingRelation(planRoutinesRes.error)
      ? []
      : ((planRoutinesRes.data as PlanRoutineRow[]) ?? []),
    templateBlocks: (blocksRes.data as TemplateBlockRow[]) ?? [],
    templateItems: (itemsRes.data as TemplateItemRow[]) ?? [],
    rules: (rulesRes.data as RecurrenceRuleRow[]) ?? [],
    schedules: (schedulesRes.data as ScheduleItemRow[]) ?? [],
    sessions: sessions.map(normalizeSession),
    bodyWeights: (weightsRes.data as BodyWeightRow[]) ?? [],
    bodyMeasures: (measuresRes.data as BodyMeasureRow[]) ?? [],
    checkins: (checkinsRes.data as TendonCheckinRow[]) ?? [],
    aiEntries,
    aerobicActivities: (aerobicRes.data as AerobicActivityRow[]) ?? [],
    sessionComments: (commentsRes.data as SessionCommentRow[]) ?? [],
    heartRateCounts: heartRateRes.error
      ? null
      : new Map(
          ((heartRateRes.data as { id: string; sample_count: number }[] | null) ?? []).map((row) => [
            row.id,
            row.sample_count,
          ]),
        ),
  }
}

/** Full heart-rate rows for the given sessions, in chunks to keep URLs short. */
export async function fetchHeartRate(
  client: SupabaseClient,
  sessionIds: string[],
): Promise<SessionHeartRateRow[]> {
  const rows: SessionHeartRateRow[] = []
  for (let i = 0; i < sessionIds.length; i += 50) {
    const { data, error } = await client
      .from('session_heart_rate')
      .select('id, owner_id, sample_at, sample_bpm')
      .in('id', sessionIds.slice(i, i + 50))
    if (error) throw new SyncError(`Pull failed: ${error.message}`)
    rows.push(...((data as SessionHeartRateRow[] | null) ?? []))
  }
  return rows
}
