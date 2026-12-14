import { describe, expect, it } from 'vitest'
import { SYS } from './exercises'
import { buildProgramRows, isCanonicalRecipe } from './recipe'
import {
  UPPER_LOWER_PROGRAM_TAG,
  UPPER_LOWER_SOURCE_KEY,
  UPPER_LOWER_TEMPLATES,
} from './upperLower4day'

describe('Upper / Lower 4-day recipe', () => {
  it('defines four consecutive days A–D with coaching notes on every exercise', () => {
    expect(UPPER_LOWER_TEMPLATES.map((row) => row.slot)).toEqual(['A', 'B', 'C', 'D'])
    expect(UPPER_LOWER_TEMPLATES.every((row) => row.notes.startsWith(UPPER_LOWER_PROGRAM_TAG))).toBe(true)
    expect(UPPER_LOWER_SOURCE_KEY).toBe('upper-lower-4-day')

    for (const day of UPPER_LOWER_TEMPLATES) {
      for (const item of day.items) {
        expect(item.notes?.trim().length ?? 0).toBeGreaterThan(25)
      }
    }
  })

  it('includes Bayesian Cable Curl, EZ-Bar Skull Crusher, elbow-tendon prep, and 2x/wk coverage', () => {
    const [upper1, lower1, upper2, lower2] = UPPER_LOWER_TEMPLATES

    // Both Upper days open with rotator cuff + isometric hammer curl analgesia
    for (const day of [upper1, upper2]) {
      const warmup = day?.blocks.find((block) => block.key === 'warmup')
      expect(warmup?.items.map((item) => item.exerciseId)).toEqual([
        SYS.externalRotation,
        SYS.isometricHammerCurl,
      ])
    }

    // Strict Press is standalone (not supersetted) so trunk & CNS stay fresh
    const pressBlock = upper1?.blocks.find((block) => block.key === 'strict_press')
    expect(pressBlock?.format).toBe('straight')
    expect(pressBlock?.items.map((item) => item.exerciseId)).toEqual([SYS.strictPress])

    // Requested arm exercises + 2x/wk side delts, calves, and balanced horizontal pulling
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.bayesianCableCurl)
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.tricepsPushdown)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.ezBarSkullCrusher)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.hammerCurl)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.seatedCableRow)
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.cableLateralRaise)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.cableLateralRaise)

    // Axial lower-body lifts separated across Lower 1 (Squat) and Lower 2 (RDL)
    const lower1Ids = lower1?.items.map((item) => item.exerciseId) ?? []
    const lower2Ids = lower2?.items.map((item) => item.exerciseId) ?? []
    expect(lower1Ids).toContain(SYS.barbellBackSquat)
    expect(lower1Ids).not.toContain(SYS.romanianDeadlift)
    expect(lower1Ids).toContain(SYS.seatedLegCurl)
    expect(lower1Ids).toContain(SYS.hipAdductionMachine)
    expect(lower1Ids).toContain(SYS.cableCrunch)
    expect(lower1Ids).toContain(SYS.standingCalfRaise)

    expect(lower2Ids).toContain(SYS.romanianDeadlift)
    expect(lower2Ids).not.toContain(SYS.barbellBackSquat)
    expect(lower2Ids).toContain(SYS.cableGluteKickback)
    expect(lower2Ids).toContain(SYS.standingCalfRaise)
    expect(lower2Ids).toContain(SYS.suitcaseCarry)
  })

  it('builds a canonical recipe', () => {
    const templates = Object.fromEntries(
      UPPER_LOWER_TEMPLATES.map((row) => [
        row.slot,
        { id: `t-${row.slot}`, name: row.name, notes: row.notes, source_slot: row.slot },
      ]),
    )
    let id = 0
    const recipe = buildProgramRows({
      definitions: UPPER_LOWER_TEMPLATES,
      templates,
      now: '2026-12-14T18:00:00.000Z',
      newId: () => `id-${++id}`,
    })
    expect(
      isCanonicalRecipe({
        definitions: UPPER_LOWER_TEMPLATES,
        templates,
        blocks: recipe.blocks,
        items: recipe.items,
      }),
    ).toBe(true)
  })
})
