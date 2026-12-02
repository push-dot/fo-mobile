import { describe, expect, it } from 'vitest'
import { EMPTY_SHEET, NEWCOMER, TENURE_CHIPS } from '../constants'
import { profileQuery } from '../api/schemas'
import { appliedCount, careerLine, filterSummary, proposalSubtitle, tenureChipOn, tenureOf, toggleTenureChip } from './filters'
import { TEST_COPY } from '../__tests__/constants'

describe('hub filters', () => {
  it('buckets tenure years', () => {
    expect([0, 1, 2, 3, 5, 6, 9, 10, 15].map(tenureOf)).toEqual(['0', '1-2', '1-2', '3-5', '3-5', '6-9', '6-9', '10+', '10+'])
  })

  it('summarises and counts applied filters', () => {
    const f = { ...EMPTY_SHEET, status: ['seeking' as const], tenure: ['3-5' as const] }
    expect(filterSummary(f)).toBe(TEST_COPY.midSeekingSummary)
    expect(appliedCount(f)).toBe(2)
    expect(appliedCount({ ...f, explore: 'offers' })).toBe(3)
    expect(appliedCount({ ...EMPTY_SHEET, explore: 'received' })).toBe(1)
    expect(filterSummary(EMPTY_SHEET)).toBe('')
  })

  it('appliedCount counts received as one filter', () => {
    expect(appliedCount({ ...EMPTY_SHEET, explore: 'received' })).toBe(1)
  })

  it('appliedCount counts offers as one filter', () => {
    expect(appliedCount({ ...EMPTY_SHEET, explore: 'offers' })).toBe(1)
  })

  it('profileQuery passes explore=received', () => {
    expect(profileQuery([], { ...EMPTY_SHEET, explore: 'received' }).explore).toBe('received')
  })

  it('turning explore off lists everyone and counts as a filter', () => {
    const all = { ...EMPTY_SHEET, explore: null }
    expect('explore' in profileQuery([], all) && profileQuery([], all).explore).toBeUndefined()
    expect(appliedCount(all)).toBe(1)
  })

  it('proposalSubtitle joins career line and status', () => {
    expect(proposalSubtitle({ jobCategory: 'dev', tenureYears: 4, careerStatus: 'seeking' })).toBe(TEST_COPY.devSeekingSubtitle)
  })

  it('formats card lines', () => {
    expect(careerLine({ jobCategory: 'dev', tenureYears: 5 })).toBe(TEST_COPY.devFiveYears)
    expect(careerLine({ jobCategory: null, tenureYears: 0 })).toBe(NEWCOMER)
    expect(careerLine({ jobCategory: 'plan', tenureYears: null })).toBe(TEST_COPY.plan)
  })

  it('sends every picked tenure and status to push-be', () => {
    const many = { ...EMPTY_SHEET, tenure: ['0' as const, '1-2' as const, '10+' as const], status: ['seeking' as const] }
    expect(profileQuery(['dev'], many)).toEqual({
      category: ['dev'],
      explore: 'recommended',
      tenure: ['0', '1-2', '10+'],
      status: ['seeking'],
    })
  })
})

describe('tenure chips', () => {
  const first = TENURE_CHIPS[0]!

  it('draws the four board chips', () => {
    expect(TENURE_CHIPS.map((c) => c.label)).toEqual([TEST_COPY.tenureZeroToTwo, TEST_COPY.tenureThreeToFive, TEST_COPY.tenureSixToNine, TEST_COPY.tenureTenPlus])
  })

  it('the 0-2 years chip sends both 0 and 1-2, and clears both', () => {
    const on = toggleTenureChip(['3-5'], first)
    expect(on).toEqual(['3-5', '0', '1-2'])
    expect(tenureChipOn(on, first)).toBe(true)
    expect(toggleTenureChip(on, first)).toEqual(['3-5'])
  })

  it('counts one chip once and a half-picked chip as picked', () => {
    expect(appliedCount({ ...EMPTY_SHEET, tenure: ['0', '1-2'] })).toBe(1)
    expect(filterSummary({ ...EMPTY_SHEET, tenure: ['1-2'] })).toBe(TEST_COPY.tenureZeroToTwo)
    expect(tenureChipOn(['1-2'], first)).toBe(false)
  })
})
