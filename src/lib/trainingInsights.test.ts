import { describe, expect, it } from 'vitest'
import type { SessionDoc, TemplateItemRow } from '../types/db'
import type { StoreData } from './store'
import { targetProgress, trackedTargets, trainingInsights } from './trainingInsights'

const today = '2026-03-19'
const item = {
  id: 'slot',
  template_id: 'template',
  exercise_id: 'press',
  planned_sets: 2,
  target_reps: 8,
  target_weight_kg: 50,
  load_increment_kg: 2.5,
  block_role: 'gym',
} as TemplateItemRow

function fixture(reps: number[]) {
  return {
    exercises: [{ id: 'press', name: 'Press', measurement: 'weight_reps' }],
    templates: [{ id: 'template' }],
    templateItems: [{ ...item }],
    aerobicActivities: [{ recorded_on: today, duration_s: 1800, moderate: true }],
    sessions: reps.map((r, i) => {
      const date = '2026-03-' + (19 - i)
      return {
        id: date,
        status: 'completed',
        started_at: date + 'T12:00:00',
        session_exercises: [
          {
            template_item_id: 'slot',
            exercise_id: 'press',
            measurement_snapshot: 'weight_reps',
            sets: [0, 1, 2].map((position) => ({
              position,
              is_warmup: position === 0,
              weight_kg: position === 0 ? 10 : 50,
              reps: r,
              rpe: 8,
              completed_at: date + 'T12:10:00',
            })),
          },
        ],
      }
    }),
  } as unknown as StoreData
}
function work(s: SessionDoc) {
  return s.session_exercises[0].sets[1]
}

describe('local coaching', () => {
  it('compares rolling weeks and excludes warmups and skipped sessions', () => {
    const s = fixture(Array(9).fill(8))
    s.sessions[0].status = 'skipped'
    const { week, previous } = trainingInsights(s, today)
    expect(week).toEqual({ workouts: 6, sets: 12, minutes: 60, aerobicMinutes: 30 })
    expect(previous).toEqual({ workouts: 2, sets: 4, minutes: 20, aerobicMinutes: 0 })
  })
  it('progresses only two matching complete exposures within effort limits', () => {
    const s = fixture([8, 8, 7])
    const suggestions = () => trainingInsights(s, today).progression
    expect(suggestions()[0].kg).toBe(52.5)
    s.sessions[1].is_deload = true
    expect(suggestions()).toEqual([])
    s.sessions[1].is_deload = false
    work(s.sessions[1]).rpe = null
    expect(suggestions()).toEqual([])
    work(s.sessions[1]).rpe = 8
    s.templates[0].locked = true
    expect(suggestions()).toEqual([])
    s.templates[0].locked = false
    s.templateItems[0].target_weight_kg = 52.5
    expect(suggestions()).toEqual([])
  })
  it('progresses fixed rep-only targets', () => {
    const s = fixture([8, 8])
    s.exercises[0].measurement = 'reps'
    for (const entry of s.sessions) {
      entry.session_exercises[0].measurement_snapshot = 'reps'
      for (const row of entry.session_exercises[0].sets) row.weight_kg = null
    }
    expect(trainingInsights(s, today).progression[0].reps).toBe(9)
  })
  it('flags only four comparable exposures without increased reps', () => {
    const s = fixture([6, 7, 7, 7])
    expect(trainingInsights(s, today).plateaus).toEqual([{ id: 'press', name: 'Press', count: 4 }])
    work(s.sessions[2]).weight_kg = 55
    expect(trainingInsights(s, today).plateaus).toEqual([])
    expect(trainingInsights(fixture([7, 7, 6, 6]), today).plateaus).toEqual([])
  })
  it('tracks matching work only after the recommendation and within one session', () => {
    const s = fixture([7, 8])
    const targets = trackedTargets([{ item, kg: 50, reason: '' }])
    const progress = () => targetProgress(targets, s.sessions, today + 'T10:00:00')
    expect(progress().met).toBe(0)
    work(s.sessions[0]).reps = 8
    expect(progress().met).toBe(0)
    s.sessions[0].session_exercises[0].sets[2].reps = 8
    expect(progress()).toEqual({ met: 1, total: 1 })
    work(s.sessions[0]).completed_at = null
    expect(progress().met).toBe(0)
  })
})
