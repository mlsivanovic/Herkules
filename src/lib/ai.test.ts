import { describe, it, expect } from 'vitest'
import { generate, parseAnswer, revised, type Request, type Draft } from './ai'
import type { StoreData } from './store'

const item = {
  id: 'a',
  template_id: 't',
  exercise_id: 'e',
  updated_at: '2026-01-01',
  planned_sets: 3,
  target_weight_kg: 50,
  notes: 'PRIVATE',
}
const model = {
  templates: [{ id: 't', name: 'Day' }],
  templateItems: [item],
  exercises: [{ id: 'e', measurement: 'weight_reps', name: 'Press' }],
  sessions: [
    {
      status: 'completed',
      started_at: new Date().toISOString(),
      template_id: 't',
      notes: 'PRIVATE',
      session_exercises: [
        {
          name_snapshot: 'Press',
          exercise_id: 'e',
          sets: [
            { completed_at: 'yes', is_warmup: true, reps: 1234 },
            { completed_at: 'yes', weight_kg: 50, reps: 7 },
          ],
        },
      ],
    },
  ],
  aerobicActivities: [],
  profile: { display_name: 'PRIVATE' },
} as unknown as StoreData
const draft: Draft = {
  days: 35,

  mode: 'weekly',
  goal: 'strength',
  limits: '',
  question: '',
  target: '',
}
const q = generate(model, draft, 'sr', 'abcd')
const reply = (changes: unknown, request = 'abcd') =>
  'Review\n```json\n' + JSON.stringify({ request, changes }) + '\n```'
describe('AI coach', () => {
  it('shares work sets without private notes, profile or warmups', () => {
    expect(q.prompt).toContain('Serbian (Latin)')
    expect(q.prompt).toContain('"request":"abcd"')
    expect(q.prompt).toContain('[50,7')
    expect(q.prompt).not.toMatch(/PRIVATE|1234/)
  })
  it('limits a workout review to the selected session and includes only explicit memory', () => {
    const session = model.sessions[0]
    const data = {
      ...model,
      sessions: [
        { ...session, id: 'a' },
        { ...session, id: 'b', rpe: 9 },
      ],
    }
    const input = { ...draft, mode: 'session' as const, target: 'a' }
    const without = generate(data, input, 'en', 'one')
    const withMemory = generate(data, input, 'en', 'two', [{ summary: 'earlier advice' }])
    expect(without.prompt).not.toContain('earlier advice')
    expect(withMemory.prompt).toContain('earlier advice')
    expect(withMemory.prompt).not.toContain('"rpe":9')
    expect(withMemory.prompt).toContain('[50,7')
  })
  it('previews and revises only selected fields without mutating templates', () => {
    const { changes } = parseAnswer(reply([{ slot: 1, sets: 2, kg: 52.5, reps: 8 }]), q)
    expect(revised(changes, q.slots, model.templates, 'now')[0]).toMatchObject({
      planned_sets: 2,
      target_weight_kg: 52.5,
      target_reps_max: 8,
      notes: 'PRIVATE',
    })
    expect(q.slots[0].planned_sets).toBe(3)
    expect(() =>
      revised(changes, q.slots, [{ ...model.templates[0], locked: true }], 'now'),
    ).toThrow()
    expect(() =>
      revised(changes, [{ ...q.slots[0], updated_at: '2026-01-02' }], model.templates, 'now'),
    ).toThrow()
  })
  it('rejects stale answers and malformed edits', () => {
    expect(() => parseAnswer(reply([], 'wrong'), q)).toThrow()
    for (const change of [
      { slot: 2, sets: 2 },
      { slot: 1, kg: -1 },
      { slot: 1, sets: 0 },
      { slot: 1, reps: '2' },
      { slot: 1, sets: 2, id: 'fake' },
    ])
      expect(() => parseAnswer(reply([change]), q)).toThrow()
  })
  it('maps catalog references and requires matching measurement targets', () => {
    const build: Request = { ...q, mode: 'build' }
    const plan = (exercise: number, reps?: number) =>
      JSON.stringify({
        request: 'abcd',
        plan: 'Strength',
        days: [{ name: 'Day A', items: [{ exercise, sets: 2, reps }] }],
      })
    expect(parseAnswer(plan(1, 8), build).program?.days[0].items[0].exercise.id).toBe('e')
    expect(() => parseAnswer(plan(2, 8), build)).toThrow()
    expect(() => parseAnswer(plan(1), build)).toThrow()
  })
})
