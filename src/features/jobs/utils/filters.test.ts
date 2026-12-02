import { describe, expect, it } from 'vitest'
import { EMPTY, FILTER_TITLES, MAX_REGIONS, SIDOS } from '../constants'
import { toQuery } from '../api/schemas'
import { chipText, toggleRegion } from './filters'
import { TEST_COPY } from '../__tests__/constants'

describe('jobs filters', () => {
  it('labels chips in sheet order', () => {
    expect(chipText('category', EMPTY)).toBe(FILTER_TITLES.category)
    expect(chipText('careerYears', EMPTY)).toBe(FILTER_TITLES.careerYears)
  })

  it('prefixes a single pick with the filter title', () => {
    expect(chipText('category', { ...EMPTY, category: ['dev'] })).toBe(TEST_COPY.devCategoryChip)
    expect(chipText('careerYears', { ...EMPTY, careerYears: ['4-6'] })).toBe(TEST_COPY.careerChip)
    expect(chipText('location', { ...EMPTY, location: [TEST_COPY.jeju] })).toBe(TEST_COPY.jejuChip)
  })

  it('shows the first pick and the rest count for several picks', () => {
    expect(chipText('category', { ...EMPTY, category: ['data', 'dev'] })).toBe(TEST_COPY.devPlusOne)
    expect(chipText('skills', { ...EMPTY, skills: ['Kotlin', 'Go', 'Rust'] })).toBe(TEST_COPY.kotlinPlusTwo)
  })

  it('sends only set filters', () => {
    expect(toQuery({ ...EMPTY, skills: ['Go'] })).toEqual({ skills: ['Go'] })
  })

  it('keeps whole sido and its districts exclusive', () => {
    expect(toggleRegion([TEST_COPY.seoulGangnam, TEST_COPY.seoulSeocho, TEST_COPY.gyeonggiSeongnam], TEST_COPY.seoul)).toEqual([TEST_COPY.gyeonggiSeongnam, TEST_COPY.seoul])
    expect(toggleRegion([TEST_COPY.seoul, TEST_COPY.remote], TEST_COPY.seoulGangnam)).toEqual([TEST_COPY.remote, TEST_COPY.seoulGangnam])
    expect(toggleRegion([TEST_COPY.seoulGangnam], TEST_COPY.seoulGangnam)).toEqual([])
  })

  it('stops adding a district at the cap but still removes one', () => {
    const full = [TEST_COPY.seoulGangnam, TEST_COPY.seoulSeocho, TEST_COPY.gyeonggiSeongnam, TEST_COPY.incheonBupyeong, TEST_COPY.busanHaeundae]
    expect(full).toHaveLength(MAX_REGIONS)
    expect(toggleRegion(full, TEST_COPY.daejeonSeo)).toEqual(full)
    expect(toggleRegion(full, TEST_COPY.seoulGangnam)).toEqual([TEST_COPY.seoulSeocho, TEST_COPY.gyeonggiSeongnam, TEST_COPY.incheonBupyeong, TEST_COPY.busanHaeundae])
  })

  it('lists the 12 provinces in board order', () => {
    expect([...SIDOS]).toEqual(TEST_COPY.sidos)
  })
})
