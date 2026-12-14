import { describe, expect, it } from 'vitest'
import { computeFocusedScrollDelta, computeKeyboardInset } from './keyboardScroll'

describe('computeKeyboardInset', () => {
  it('computes positive keyboard inset and clamps negative values to 0', () => {
    expect(computeKeyboardInset(800, 480, 0)).toBe(320)
    expect(computeKeyboardInset(800, 480, 20)).toBe(300)
    expect(computeKeyboardInset(800, 800, 0)).toBe(0)
    expect(computeKeyboardInset(800, 820, 0)).toBe(0)
  })
})

describe('computeFocusedScrollDelta', () => {
  it('returns 0 when row is already comfortably inside the visible band', () => {
    const delta = computeFocusedScrollDelta({
      rowTop: 180,
      rowBottom: 250,
      viewportTop: 0,
      viewportHeight: 460,
      obstacleTop: 100,
      obstacleBottom: 400,
    })
    expect(delta).toBe(0)
  })

  it('scrolls downward (positive delta) when row is obscured by keyboard or dock', () => {
    const delta = computeFocusedScrollDelta({
      rowTop: 420,
      rowBottom: 490,
      viewportTop: 0,
      viewportHeight: 460,
      obstacleTop: 100,
      obstacleBottom: 400,
    })
    // visibleTop = 112, visibleBottom = 388, bandHeight = 276, rowHeight = 70
    // targetTop = 112 + (276 - 70)/2 = 215 => delta = 420 - 215 = 205
    expect(delta).toBe(205)
  })

  it('scrolls upward (negative delta) when row is covered by sticky header', () => {
    const delta = computeFocusedScrollDelta({
      rowTop: 60,
      rowBottom: 130,
      viewportTop: 0,
      viewportHeight: 460,
      obstacleTop: 100,
      obstacleBottom: 400,
    })
    expect(delta).toBe(-155)
  })

  it('aligns top of row to visibleTop when row is taller than available band', () => {
    const delta = computeFocusedScrollDelta({
      rowTop: 220,
      rowBottom: 420,
      viewportTop: 0,
      viewportHeight: 300,
      obstacleTop: 100,
      obstacleBottom: 280,
    })
    // visibleTop = 112, visibleBottom = 268 => bandHeight = 156 <= rowHeight = 200
    expect(delta).toBe(108)
  })

  it('returns 0 when visible band is collapsed', () => {
    const delta = computeFocusedScrollDelta({
      rowTop: 200,
      rowBottom: 260,
      viewportTop: 0,
      viewportHeight: 200,
      obstacleTop: 190,
      obstacleBottom: 200,
    })
    expect(delta).toBe(0)
  })
})
