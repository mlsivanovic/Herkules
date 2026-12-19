import { describe, expect, it } from 'vitest'
import { SYS } from './exercises'
import { buildProgramRows, isCanonicalRecipe } from './recipe'
import {
  UPPER_LOWER_PROGRAM_TAG,
  UPPER_LOWER_SOURCE_KEY,
  UPPER_LOWER_SOURCE_VERSION,
  UPPER_LOWER_TEMPLATES,
} from './upperLower4day'

describe('Upper / Lower 4-day recipe', () => {
  it('defines four consecutive days A–D with coaching notes and consistent RPE/RIR on every exercise', () => {
    expect(UPPER_LOWER_TEMPLATES.map((row) => row.slot)).toEqual(['A', 'B', 'C', 'D'])
    expect(UPPER_LOWER_TEMPLATES.every((row) => row.notes.startsWith(UPPER_LOWER_PROGRAM_TAG))).toBe(true)
    expect(UPPER_LOWER_SOURCE_KEY).toBe('upper-lower-4-day')
    expect(UPPER_LOWER_SOURCE_VERSION).toBe(2)

    for (const day of UPPER_LOWER_TEMPLATES) {
      for (const item of day.items) {
        expect(item.notes?.trim().length ?? 0).toBeGreaterThan(25)
        if (item.rpe && item.rir) {
          expect(item.rpe[0] + item.rir[1]).toBe(10)
          expect(item.rpe[1] + item.rir[0]).toBe(10)
        }
      }
    }
  })

  it('includes Overhead Cable Triceps Extension (no skull crusher), tracked tendon prep, backups, and 2x/wk coverage', () => {
    const [upper1, lower1, upper2, lower2] = UPPER_LOWER_TEMPLATES

    // Both Upper days open with tracked tendon prep (rotator cuff + isometric hammer curl analgesia)
    for (const day of [upper1, upper2]) {
      const prep = day?.blocks.find((block) => block.key === 'tendon_prep')
      expect(prep?.role).toBe('tendon')
      expect(prep?.items.map((item) => item.exerciseId)).toEqual([
        SYS.externalRotation,
        SYS.isometricHammerCurl,
      ])
    }

    // Strict Press is standalone (not supersetted) so trunk & CNS stay fresh
    const pressBlock = upper1?.blocks.find((block) => block.key === 'strict_press')
    expect(pressBlock?.format).toBe('straight')
    expect(pressBlock?.items.map((item) => item.exerciseId)).toEqual([SYS.strictPress])

    // Overhead Cable Triceps Extension on Upper 1 (away from Weighted Dip) & Triceps Pushdown on Upper 2
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.bayesianCableCurl)
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.overheadCableTricepsExtension)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.tricepsPushdown)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.hammerCurl)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.seatedCableRow)
    expect(upper1?.items.map((item) => item.exerciseId)).toContain(SYS.cableLateralRaise)
    expect(upper2?.items.map((item) => item.exerciseId)).toContain(SYS.cableLateralRaise)

    // No EZ-Bar Skull Crusher anywhere in the plan
    const allIds = UPPER_LOWER_TEMPLATES.flatMap((day) => day.items.map((item) => item.exerciseId))
    expect(allIds).not.toContain('6c990db8-35f4-4a2d-a05f-00000000002e')

    // Key backup exercises are wired directly (not only prose)
    const backups = new Map(
      UPPER_LOWER_TEMPLATES.flatMap((day) =>
        day.items.filter((item) => item.backupExerciseId).map((item) => [item.exerciseId, item.backupExerciseId]),
      ),
    )
    expect(backups.get(SYS.dumbbellBenchPress)).toBe(SYS.barbellBenchPress)
    expect(backups.get(SYS.latPulldown)).toBe(SYS.neutralGripLatPulldown)
    expect(backups.get(SYS.bayesianCableCurl)).toBe(SYS.ropeHammerCurl)
    expect(backups.get(SYS.overheadCableTricepsExtension)).toBe(SYS.singleArmCableTricepsExtension)
    expect(backups.get(SYS.pullUp)).toBe(SYS.neutralGripPullUp)
    expect(backups.get(SYS.seatedCableRow)).toBe(SYS.chestSupportedTBarRow)
    expect(backups.get(SYS.barbellBackSquat)).toBe(SYS.hackSquat)
    expect(backups.get(SYS.romanianDeadlift)).toBe(SYS.trapBarDeadlift)
    expect(backups.get(SYS.legPress)).toBe(SYS.bulgarianSplitSquat)
    expect(backups.get(SYS.suitcaseCarry)).toBe(SYS.farmerCarry)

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

  it('builds a canonical recipe with backup exercises and tracked tendon blocks', () => {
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
      now: '2026-12-19T18:00:00.000Z',
      newId: () => `id-${++id}`,
    })
    const benchRow = recipe.items.find((row) => row.exercise_id === SYS.dumbbellBenchPress)
    expect(benchRow?.backup_exercise_id).toBe(SYS.barbellBenchPress)

    const isoRow = recipe.items.find((row) => row.exercise_id === SYS.isometricHammerCurl)
    expect(isoRow?.is_warmup).toBe(false)
    expect(isoRow?.block_role).toBe('tendon')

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
