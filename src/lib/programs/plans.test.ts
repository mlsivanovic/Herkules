import { describe, expect, it } from 'vitest'
import type { TemplateRow, TrainingPlanRow } from '../../types/db'
import { HYBRID_TEMPLATES } from './hybrid4day'
import {
  applyHybridPlanMembership,
  compactMemberships,
  compactPlanPositions,
  extraDuplicateMemberships,
  extraDuplicateSlotTemplates,
  hybridPlanFrom,
  isPoolTemplate,
  missingPlanMemberships,
  nextPlanPosition,
  nextTemplateForPlan,
  orphanHybridTemplates,
  planSequenceForPlan,
  poolTemplates,
  sortPlanTemplates,
  templatePlanIds,
  unassignedTemplates,
  workoutSequenceSuggestion,
} from './plans'

const NOW = '2026-08-19T12:00:00.000Z'

function template(
  id: string,
  patch: Partial<TemplateRow> & Pick<TemplateRow, 'name'>,
): TemplateRow {
  return {
    id,
    owner_id: 'u1',
    notes: null,
    plan_id: null,
    plan_position: 0,
    created_at: NOW,
    updated_at: NOW,
    ...patch,
  }
}

describe('plan membership', () => {
  it('sorts members by plan_position then id', () => {
    const rows = [
      template('b', { name: 'B', plan_id: 'p1', plan_position: 1 }),
      template('a', { name: 'A', plan_id: 'p1', plan_position: 0 }),
      template('c', { name: 'C', plan_id: 'p2', plan_position: 0 }),
    ]
    expect(sortPlanTemplates(rows, 'p1').map((row) => row.id)).toEqual(['a', 'b'])
  })

  it('appends at max position + 1', () => {
    const rows = [
      template('a', { name: 'A', plan_id: 'p1', plan_position: 0 }),
      template('b', { name: 'B', plan_id: 'p1', plan_position: 4 }),
    ]
    expect(nextPlanPosition(rows, 'p1')).toBe(5)
    expect(nextPlanPosition(rows, 'missing')).toBe(0)
  })

  it('compacts gapped positions', () => {
    const rows = [
      template('a', { name: 'A', plan_id: 'p1', plan_position: 0 }),
      template('b', { name: 'B', plan_id: 'p1', plan_position: 4 }),
    ]
    expect(compactPlanPositions(rows, 'p1').map((row) => row.plan_position)).toEqual([0, 1])
  })

  it('keeps the oldest template when a plan has two rows in the same slot', () => {
    const rows = [
      template('new-a', { name: 'Hybrid A', plan_id: 'p1', plan_position: 0, source_slot: 'A', created_at: '2026-08-22T00:00:00.000Z' }),
      template('old-a', { name: 'Hybrid A', plan_id: 'p1', plan_position: 0, source_slot: 'A', created_at: '2026-08-01T00:00:00.000Z' }),
      template('only-b', { name: 'Hybrid B', plan_id: 'p1', plan_position: 1, source_slot: 'B', created_at: '2026-08-01T00:00:00.000Z' }),
    ]
    expect(extraDuplicateSlotTemplates(rows).map((row) => row.id)).toEqual(['new-a'])
  })

  it('lists unassigned routines', () => {
    const rows = [
      template('a', { name: 'A', plan_id: 'p1', plan_position: 0 }),
      template('b', { name: 'B' }),
    ]
    expect(unassignedTemplates(rows).map((row) => row.id)).toEqual(['b'])
  })

  it('prefers memberships so a pool routine can sit on two plans', () => {
    const rows = [
      template('starter', { name: 'Hybrid A', plan_id: 'p1', plan_position: 0, source_slot: 'A' }),
      template('pool', { name: 'Push' }),
    ]
    const memberships = [
      { plan_id: 'p1', template_id: 'starter', position: 0 },
      { plan_id: 'p1', template_id: 'pool', position: 1 },
      { plan_id: 'p2', template_id: 'pool', position: 0 },
    ]
    expect(sortPlanTemplates(rows, 'p1', memberships).map((row) => row.id)).toEqual(['starter', 'pool'])
    expect(sortPlanTemplates(rows, 'p2', memberships).map((row) => row.id)).toEqual(['pool'])
    expect(unassignedTemplates(rows, memberships)).toEqual([])
    expect(nextPlanPosition(rows, 'p2', memberships)).toBe(1)
    expect(compactMemberships(memberships, 'p1').map((row) => row.position)).toEqual([0, 1])
    expect(templatePlanIds('pool', memberships)).toEqual(['p1', 'p2'])
  })

  it('treats trainer-created unlocked routines as pool, not starter days', () => {
    expect(isPoolTemplate(template('a', { name: 'Push' }))).toBe(true)
    expect(isPoolTemplate(template('b', { name: 'Hybrid A', source_slot: 'A' }))).toBe(false)
    expect(isPoolTemplate(template('c', { name: 'Assigned', locked: true }))).toBe(false)
    expect(poolTemplates([
      template('a', { name: 'Push' }),
      template('b', { name: 'Hybrid A', source_slot: 'A' }),
    ]).map((row) => row.id)).toEqual(['a'])
  })

  it('synthesizes missing memberships from exclusive plan_id rows', () => {
    const rows = [
      template('a', { name: 'A', plan_id: 'p1', plan_position: 2 }),
      template('b', { name: 'B' }),
    ]
    expect(missingPlanMemberships(rows, [])).toEqual([
      { plan_id: 'p1', template_id: 'a', position: 2 },
    ])
    expect(missingPlanMemberships(rows, [{ plan_id: 'p1', template_id: 'a', position: 2 }])).toEqual([])
  })

  it('drops extra memberships that share a plan and template', () => {
    expect(
      extraDuplicateMemberships([
        { id: 'keep', plan_id: 'p1', template_id: 'a', position: 0 },
        { id: 'drop', plan_id: 'p1', template_id: 'a', position: 1 },
        { id: 'other', plan_id: 'p2', template_id: 'a', position: 0 },
      ]).map((row) => row.id),
    ).toEqual(['drop'])
  })
})

describe('hybrid plan migration', () => {
  const plan: TrainingPlanRow = {
    id: 'plan-hybrid',
    owner_id: 'u1',
    name: 'Hybrid 4-day',
    notes: null,
    created_at: NOW,
    updated_at: NOW,
  }

  const installed = HYBRID_TEMPLATES.map((day, index) =>
    template(`t-${index}`, { name: day.name, notes: day.notes }),
  )

  it('finds the Hybrid plan by name', () => {
    expect(hybridPlanFrom([plan])?.id).toBe('plan-hybrid')
    expect(hybridPlanFrom([{ ...plan, name: 'PPL' }])).toBeNull()
  })

  it('treats tagged A–D templates without a shared plan as orphans', () => {
    expect(orphanHybridTemplates(installed)?.map((row) => row.id)).toEqual(['t-0', 't-1', 't-2', 't-3'])
    expect(
      orphanHybridTemplates(installed.map((row, index) => ({ ...row, plan_id: 'p1', plan_position: index }))),
    ).toBeNull()
    expect(orphanHybridTemplates(installed.slice(0, 3))).toBeNull()
  })

  it('attaches orphans to the Hybrid plan in A–D order', () => {
    const patched = applyHybridPlanMembership({ plan, templates: installed, now: NOW })
    expect(patched.map((row) => [row.id, row.plan_id, row.plan_position])).toEqual([
      ['t-0', 'plan-hybrid', 0],
      ['t-1', 'plan-hybrid', 1],
      ['t-2', 'plan-hybrid', 2],
      ['t-3', 'plan-hybrid', 3],
    ])
    expect(
      applyHybridPlanMembership({
        plan,
        templates: patched,
        now: NOW,
      }),
    ).toEqual([])
  })
})

describe('dynamic plan sequence', () => {
  const days = ['A', 'B', 'C', 'D'].map((name, index) =>
    template(`t-${name}`, { name, plan_id: 'p1', plan_position: index }),
  )
  const session = (id: string, status: 'completed' | 'skipped', planId: string | null) => ({
    id, owner_id: 'u1', template_id: null, schedule_item_id: null, name: id,
    status, planned_date: null, started_at: NOW, ended_at: NOW, notes: null, rpe: null,
    plan_id: planId, created_at: NOW, updated_at: NOW, session_exercises: [], session_blocks: [],
  })

  it('advances only for completed plan occurrences', () => {
    expect(nextTemplateForPlan('p1', days, [])?.name).toBe('A')
    expect(nextTemplateForPlan('p1', days, [session('skip', 'skipped', 'p1')])?.name).toBe('A')
    expect(nextTemplateForPlan('p1', days, [session('manual', 'completed', null)])?.name).toBe('A')
    expect(nextTemplateForPlan('p1', days, [session('done', 'completed', 'p1')])?.name).toBe('B')
  })

  it('suggests the day after the latest completed routine and wraps to the start', () => {
    const completedB = {
      ...session('done-b', 'completed', null),
      template_id: 't-B',
      started_at: '2026-08-20T10:00:00.000Z',
      ended_at: '2026-08-20T11:00:00.000Z',
    }
    expect(workoutSequenceSuggestion(days, [completedB]).nextTemplate?.name).toBe('C')

    const completedD = {
      ...completedB,
      id: 'done-d',
      template_id: 't-D',
      started_at: '2026-08-21T10:00:00.000Z',
      ended_at: '2026-08-21T11:00:00.000Z',
    }
    const suggestion = workoutSequenceSuggestion(days, [completedB, completedD])
    expect(suggestion.lastSession?.id).toBe('done-d')
    expect(suggestion.nextTemplate?.name).toBe('A')
  })

  it('uses ordered memberships for manually started pool routines', () => {
    const poolDays = [
      template('push', { name: 'Push' }),
      template('pull', { name: 'Pull' }),
      template('legs', { name: 'Legs' }),
    ]
    const memberships = poolDays.map((row, position) => ({
      plan_id: 'p-ppl',
      template_id: row.id,
      position,
    }))
    const completed = {
      ...session('manual-pull', 'completed', null),
      template_id: 'pull',
    }
    expect(workoutSequenceSuggestion(poolDays, [completed], memberships).nextTemplate?.name).toBe('Legs')
  })

  it('still reports an ad-hoc last workout when there is no sequence to suggest', () => {
    const completed = {
      ...session('empty', 'completed', null),
      name: 'Quick workout',
    }
    const suggestion = workoutSequenceSuggestion(days, [completed])
    expect(suggestion.lastSession?.name).toBe('Quick workout')
    expect(suggestion.nextTemplate).toBeNull()
  })

  it('rotates Upper/Lower routines without A/B/C/D names even after manual starts or out-of-order days', () => {
    const ulDays = [
      'Upper 1 — Horizontal + Strict Press',
      'Lower 1 — Squat + Hams + Abs',
      'Upper 2 — Incline + Vertical + Skull Crusher',
      'Lower 2 — Hinge + Quads + Glute + Carry',
    ].map((name, index) => template(`ul-${index}`, { name, plan_id: 'p-ul', plan_position: index }))

    const doneUpper1 = {
      ...session('s-1', 'completed', null),
      template_id: 'ul-0',
      started_at: '2026-12-15T10:00:00.000Z',
      ended_at: '2026-12-15T11:00:00.000Z',
    }
    expect(nextTemplateForPlan('p-ul', ulDays, [doneUpper1])?.id).toBe('ul-1')
    const afterUpper1 = workoutSequenceSuggestion(ulDays, [doneUpper1])
    expect(afterUpper1.activePlanId).toBe('p-ul')
    expect(afterUpper1.nextTemplate?.id).toBe('ul-1')
    expect(afterUpper1.nextIndex).toBe(1)
    expect(afterUpper1.planDayCount).toBe(4)

    // Out-of-order completion (Upper 2) advances to Lower 2 instead of repeating Lower 1
    const doneUpper2 = {
      ...session('s-2', 'completed', 'p-ul'),
      template_id: 'ul-2',
      started_at: '2026-12-16T10:00:00.000Z',
      ended_at: '2026-12-16T11:00:00.000Z',
    }
    expect(nextTemplateForPlan('p-ul', ulDays, [doneUpper1, doneUpper2])?.id).toBe('ul-3')

    // Completing Lower 2 wraps cleanly back to Upper 1
    const doneLower2 = {
      ...session('s-3', 'completed', 'p-ul'),
      template_id: 'ul-3',
      started_at: '2026-12-17T10:00:00.000Z',
      ended_at: '2026-12-17T11:00:00.000Z',
    }
    const seq = planSequenceForPlan('p-ul', ulDays, [doneUpper1, doneUpper2, doneLower2])
    expect(seq.lastIndex).toBe(3)
    expect(seq.nextIndex).toBe(0)
    expect(seq.nextTemplate?.id).toBe('ul-0')
  })

  it('keeps the plan sequence intact across an ad-hoc workout and falls back to Day 1 when fresh', () => {
    const ulDays = [
      template('ul-0', { name: 'Upper 1', plan_id: 'p-ul', plan_position: 0 }),
      template('ul-1', { name: 'Lower 1', plan_id: 'p-ul', plan_position: 1 }),
    ]
    const doneUpper1 = {
      ...session('s-1', 'completed', 'p-ul'),
      template_id: 'ul-0',
      started_at: '2026-12-15T10:00:00.000Z',
      ended_at: '2026-12-15T11:00:00.000Z',
    }
    const quickWorkout = {
      ...session('s-quick', 'completed', null),
      name: 'Quick core',
      started_at: '2026-12-16T10:00:00.000Z',
      ended_at: '2026-12-16T10:20:00.000Z',
    }
    const afterQuick = workoutSequenceSuggestion(ulDays, [doneUpper1, quickWorkout])
    expect(afterQuick.lastSession?.id).toBe('s-quick')
    expect(afterQuick.activePlanId).toBe('p-ul')
    expect(afterQuick.nextTemplate?.id).toBe('ul-1')

    const fresh = workoutSequenceSuggestion(ulDays, [], undefined, [{ id: 'p-ul' }])
    expect(fresh.activePlanId).toBe('p-ul')
    expect(fresh.nextTemplate?.id).toBe('ul-0')
    expect(fresh.nextIndex).toBe(0)
  })

  it('does not let a shared routine completed under another plan advance a different plan', () => {
    const shared = template('shared', { name: 'Push' })
    const other = template('other', { name: 'Pull' })
    const memberships = [
      { plan_id: 'p1', template_id: 'shared', position: 0 },
      { plan_id: 'p1', template_id: 'other', position: 1 },
      { plan_id: 'p2', template_id: 'shared', position: 0 },
    ]
    const doneInP2 = {
      ...session('s-p2', 'completed', 'p2'),
      template_id: 'shared',
    }
    expect(nextTemplateForPlan('p1', [shared, other], [doneInP2], memberships)?.id).toBe('shared')
  })
})
