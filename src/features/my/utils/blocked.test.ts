import type { BlockedUser } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { blockedCount, blockedLine } from './blocked'
import { TEST_COPY } from '../__tests__/constants'

const row = (createdAt: string, companyName?: string | null): BlockedUser => ({ user: { id: 'u1', displayName: TEST_COPY.ohJihyeon, companyName }, createdAt })
const NOW = new Date(2026, 10, 8)

describe('blockedLine', () => {
  it('reads the blocked date, without the company', () => {
    expect(blockedLine(row(new Date(2026, 10, 7, 12).toISOString(), TEST_COPY.moapay), NOW)).toBe(TEST_COPY.blockedNov7)
    expect(blockedLine(row(new Date(2026, 9, 3, 12).toISOString()), NOW)).toBe(TEST_COPY.blockedOct3)
  })

  it('adds the year for an earlier year', () => {
    expect(blockedLine(row(new Date(2025, 9, 3, 12).toISOString()), NOW)).toBe(TEST_COPY.blockedOct3Year)
  })
})

describe('blockedCount', () => {
  it('reads the people count, zero included, and nothing until the total is known', () => {
    expect(blockedCount(2)).toBe(TEST_COPY.twoPeople)
    expect(blockedCount(0)).toBe(TEST_COPY.zeroPeople)
    expect(blockedCount(undefined)).toBeUndefined()
  })
})
