import { describe, expect, it } from 'vitest'
import {
  careerPeriod,
  dayTitle,
  dday,
  followState,
  monthGrid,
  offerBadge,
  dateToYm,
  fromDayParam,
  parseYm,
  toDayParam,
  ymToDate,
  postedAt,
} from './index'
import { timeAgo } from '@/shared/utils'
import { toResumeDraft } from '../api/schemas'
import { TEST_COPY } from '../__tests__/constants'

describe('my lib', () => {
  it('maps the push-be profile draft to the viewer draft', () => {
    const d = toResumeDraft({
      displayName: TEST_COPY.kimSeojun,
      headline: TEST_COPY.backendDeveloper,
      tenureYears: 4,
      intro: TEST_COPY.intro,
      careers: [
        { company: TEST_COPY.moapay, title: TEST_COPY.backendEngineer, start: '2022-03', end: '' },
        { company: TEST_COPY.harulabs, title: TEST_COPY.serverDeveloper, start: '2021-01', end: '2022-02' },
      ],
      skills: ['Kotlin'],
    })
    expect(d.pageCount).toBeNull()
    expect(d.profile.careers).toEqual([
      { company: TEST_COPY.moapay, role: TEST_COPY.backendEngineer, startedOn: '2022-03', endedOn: null, description: '' },
      { company: TEST_COPY.harulabs, role: TEST_COPY.serverDeveloper, startedOn: '2021-01', endedOn: '2022-02', description: '' },
    ])
  })

  it('derives follow state only from what me/follows proves', () => {
    const page = (ids: string[], hasMore: boolean) => ({
      data: ids.map((userId) => ({ userId }) as never),
      page: { nextCursor: null, hasMore },
    })
    expect(followState(undefined, 'a')).toBeUndefined()
    expect(followState(page(['a'], true), 'a')).toBe(true)
    expect(followState(page(['a'], false), 'b')).toBe(false)
    expect(followState(page(['a'], true), 'b')).toBeUndefined()
  })

  it('formats career periods', () => {
    expect(careerPeriod({ startedOn: '2022-03', endedOn: null })).toBe(TEST_COPY.moapayPeriod)
    expect(careerPeriod({ startedOn: '2021-01', endedOn: '2022-02' })).toBe(
      TEST_COPY.harulabsPeriod,
    )
  })

  it('parses year-month input', () => {
    expect(parseYm('2022.3')).toBe('2022-03')
    expect(parseYm('2022-11')).toBe('2022-11')
    expect(parseYm('2022.13')).toBeNull()
    expect(parseYm('22.3')).toBeNull()
  })

  it('builds an October 2026 grid like the board (27 Sep – 31 Oct)', () => {
    const g = monthGrid(2026, 9)
    expect(g.length).toBe(35)
    expect([g[0]!.getMonth(), g[0]!.getDate()]).toEqual([8, 27])
    expect([g[34]!.getMonth(), g[34]!.getDate()]).toEqual([9, 31])
  })

  it('labels days and deadlines', () => {
    const now = new Date(2026, 9, 20, 10)
    expect(dayTitle(new Date(2026, 9, 21), now)).toBe(TEST_COPY.wedTomorrow)
    expect(dday(new Date(2026, 9, 22, 18).toISOString(), now)).toBe('D-2')
    expect(timeAgo(new Date(2026, 9, 20, 8).toISOString(), now)).toBe(TEST_COPY.twoHoursAgo)
    expect(timeAgo(new Date(2026, 9, 2).toISOString(), now)).toBe(TEST_COPY.oct2)
  })

  it('dates posts older than yesterday as month and day', () => {
    const now = new Date(2026, 9, 20, 10)
    expect(postedAt(new Date(2026, 9, 18, 20).toISOString(), now)).toBe(TEST_COPY.yesterday)
    expect(postedAt(new Date(2026, 9, 17, 12).toISOString(), now)).toBe(TEST_COPY.oct17)
    expect(postedAt(new Date(2025, 2, 1).toISOString(), now)).toBe('2025. 3. 1.')
  })

  it('maps stages and offer states to badges', () => {
    expect(offerBadge({ status: 'SENT' }, 'received')).toEqual({ label: TEST_COPY.newOffer, solid: false })
    expect(offerBadge({ status: 'READ' }, 'sent').label).toBe(TEST_COPY.read)
    expect(offerBadge({ status: 'ACCEPTED' }, 'sent')).toEqual({ label: TEST_COPY.accepted, solid: true })
  })

  it('ymToDate parses 2022.03 to March 2022', () => {
    expect(ymToDate('2022.03')).toEqual(new Date(2022, 2, 1))
  })

  it('ymToDate returns null for empty text', () => {
    expect(ymToDate('')).toBeNull()
  })

  it('dateToYm pads the month', () => {
    expect(dateToYm(new Date(2022, 2, 15))).toBe('2022.03')
  })

  it('toDayParam pads month and day', () => {
    expect(toDayParam(new Date(2026, 9, 3))).toBe('2026-10-03')
  })

  it('fromDayParam round-trips toDayParam', () => {
    const day = new Date(2026, 9, 23)
    expect(fromDayParam(toDayParam(day))).toEqual(day)
  })

  it('fromDayParam rejects bad input', () => {
    expect(fromDayParam('2026-13-01')).toBeNull()
    expect(fromDayParam('nope')).toBeNull()
  })
})
