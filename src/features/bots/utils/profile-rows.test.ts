import { TEST_COPY } from '../__tests__/constants'
import { describe, expect, it } from 'vitest'
import { ALWAYS_LABEL, COLOR_ROW, COMPANIES_ROW, DELETE_BODY, DELETE_ROW, FIT_LABEL, MATERIALS_LABEL, NOTIFY_LABEL, POSTING_LABEL, SCHEDULES_ROW } from '../constants'
import {
  allowedLine,
  allowedTitle,
  colorA11y,
  deleteTitle,
  profileGroups,
} from './profile-rows'

const ids = (kind: 'push' | 'company', over: Partial<Parameters<typeof profileGroups>[0]> = {}) =>
  profileGroups({ kind, posting: { deadline: new Date(2026, 10, 20) }, fitScore: 8.1, materialCount: 8, ...over }).flat().map((row) => row.id)

describe('bot profile rows', () => {
  it('hides colour and delete on Push Bot', () => {
    expect(ids('push')).toEqual(['posting', 'fit', 'materials', 'notify'])
  })

  it('adds the companies row after the materials on the Push Bot only', () => {
    expect(ids('push', { companyCount: 6 })).toEqual(['posting', 'fit', 'materials', 'companies', 'notify'])
    expect(ids('push', { companyCount: 0 })).not.toContain('companies')
    expect(ids('company', { companyCount: 6 })).not.toContain('companies')
    expect(profileGroups({ kind: 'push', posting: null, fitScore: null, materialCount: 23, companyCount: 6 })[0]?.at(-1)).toEqual({ id: 'companies', label: COMPANIES_ROW, value: TEST_COPY.countSix })
  })

  it('hides a row whose fact is missing', () => {
    expect(ids('company', { posting: null, fitScore: null, materialCount: null })).toEqual(['color', 'notify', 'delete'])
  })

  it('formats the posting, fit, and materials rows', () => {
    const rows = profileGroups({
      kind: 'company',
      posting: { deadline: null },
      fitScore: 7.4,
      materialCount: 8,
    }).flat()
    expect(rows).toEqual([
      { id: 'posting', label: POSTING_LABEL, value: ALWAYS_LABEL },
      { id: 'fit', label: FIT_LABEL, value: '7.4' },
      { id: 'materials', label: MATERIALS_LABEL, value: TEST_COPY.countEight },
      { id: 'color', label: COLOR_ROW },
      { id: 'notify', label: NOTIFY_LABEL },
      { id: 'delete', label: DELETE_ROW },
    ])
    expect(profileGroups({ kind: 'company', posting: { deadline: new Date(2026, 10, 20) }, fitScore: 8.1, materialCount: 1 }).flat()[0]).toMatchObject({ value: TEST_COPY.deadlineNov20 })
  })

  it('labels the delete question from the boards', () => {
    expect(deleteTitle(TEST_COPY.moapay)).toBe(TEST_COPY.deleteMoapay)
    expect(DELETE_BODY).toBe(TEST_COPY.deleteBody)
    expect(colorA11y(0)).toBe(TEST_COPY.colorOne)
  })
})

describe('bot profile allowed sites', () => {
  it('draws the row between the materials and the companies, and hides it at 0', () => {
    expect(ids('push', { companyCount: 6, allowedCount: 2 })).toEqual(['posting', 'fit', 'materials', 'allowed', 'companies', 'notify'])
    expect(ids('company', { allowedCount: 0 })).not.toContain('allowed')
    expect(ids('company', { allowedCount: null })).not.toContain('allowed')
  })

  it('words the sheet', () => {
    expect(allowedTitle(2)).toBe(TEST_COPY.allowedSitesTwo)
    expect(allowedLine(new Date(2026, 10, 3), 'posting')).toBe(TEST_COPY.allowedNov3Posting)
    expect(allowedLine(new Date(2026, 10, 5), 'company')).toBe(TEST_COPY.allowedNov5Company)
    expect(allowedLine(new Date(2026, 10, 6), 'other')).toBe(TEST_COPY.allowedNov6)
  })
})

describe('bot profile schedules', () => {
  it('draws the row first among the preferences on both kinds, with its count', () => {
    expect(ids('push', { scheduleCount: 2 })).toEqual(['posting', 'fit', 'materials', 'schedules', 'notify'])
    expect(ids('company', { scheduleCount: 0 })).toEqual(['posting', 'fit', 'materials', 'schedules', 'color', 'notify', 'delete'])
    expect(profileGroups({ kind: 'push', posting: null, fitScore: null, materialCount: null, scheduleCount: 3 })[0]?.[0]).toEqual({ id: 'schedules', label: SCHEDULES_ROW, value: TEST_COPY.countThree })
    expect(ids('push')).not.toContain('schedules')
  })
})
