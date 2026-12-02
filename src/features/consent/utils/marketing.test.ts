import { TEST_COPY } from '../__tests__/constants'
import { describe, expect, it } from 'vitest'
import { MARKETING_COPY } from '../constants'
import { marketingResult } from './marketing'

describe('marketingResult', () => {
  it('names the sender, the processed date and the result', () => {
    const at = new Date(2026, 10, 9, 12).toISOString()
    expect(marketingResult(true, at, new Date())).toBe(TEST_COPY.marketingOnNov9)
    expect(marketingResult(false, at, new Date())).toBe(TEST_COPY.marketingOffNov9)
  })

  it('falls back to today when the server sends no time', () => {
    expect(marketingResult(false, null, new Date(2026, 0, 2))).toBe(TEST_COPY.marketingOffJan2)
  })
})

describe('MARKETING_COPY', () => {
  it('reads as the SettingsMarketing board draws the row', () => {
    expect(MARKETING_COPY).toEqual({ label: TEST_COPY.marketingLabel, sub: TEST_COPY.marketingSub })
  })
})
