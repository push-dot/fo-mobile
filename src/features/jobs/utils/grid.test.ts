import { describe, expect, it } from 'vitest'
import { gridFillWidth } from './grid'

describe('gridFillWidth', () => {
  it('fills two columns with equal 20pt side margins on any width', () => {
    for (const screen of [375, 390, 402, 440]) {
      const w = gridFillWidth(screen)
      expect(screen - w * 2 - 12 - 40).toBeLessThanOrEqual(1)
      expect(screen - w * 2 - 12 - 40).toBeGreaterThanOrEqual(0)
    }
  })

  it('draws 175pt cards on a 402pt screen and 194pt on a 440pt screen', () => {
    expect(gridFillWidth(402)).toBe(175)
    expect(gridFillWidth(440)).toBe(194)
  })
})
