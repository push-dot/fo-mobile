import type { Application, Offer, Posting, Profile } from '@push/api-client'
import { brandColor } from '@push/shared'
import { registerMockBrandColors } from '@push/shared/mock-brand'
import { describe, expect, it, vi } from 'vitest'
import { QS_DATA_COPY, QS_HUB_PARTS, QUICK_STARTS } from '../constants'
import { quickStartFrom } from '../api/schemas'
import { docMeta, initialPicks, postingMeta, startLink } from '../utils/quick-start-data'
import { QUICK_START_DATA_TEXT } from './constants'

vi.mock('@/features/my', async () => {
  const { MY_MOCK } = await import('./constants')
  return { dday: () => MY_MOCK.dday, stageSolid: (stage: string) => MY_MOCK.solidStages.includes(stage) }
})

const now = new Date('2026-10-21T09:00:00')

it('keeps the previous design order, with the calendar after the application status', () => {
  expect(QUICK_STARTS.map((q) => q.key)).toEqual(['link', 'match', 'gap', 'fit', 'boost', 'deadline', 'status', 'calendar', 'hub', 'exp', 'reply', 'coffee', 'post'])
})
const posting = (id: string, deadline: string | null, career = { careerMin: 4, careerMax: 6 as number | null }) =>
  ({ id, company: QUICK_START_DATA_TEXT.moapay, title: QUICK_START_DATA_TEXT.backend, location: QUICK_START_DATA_TEXT.gangnam, deadline, ...career }) as Posting
const person = (userId: string) => ({ userId, displayName: QUICK_START_DATA_TEXT.ohJihyeon, headline: QUICK_START_DATA_TEXT.frontend }) as Profile

describe('quickStartFrom (real mode)', () => {
  it('lists bookmarks for fit', () => {
    const bookmarks = [posting('a', '2026-10-30'), posting('b', '2026-10-23'), posting('c', '2026-10-20'), posting('d', null)]
    const fit = quickStartFrom('fit', { bookmarks, doc: QUICK_START_DATA_TEXT.resumePdf }, now)
    expect(fit.doc).toBe(QUICK_START_DATA_TEXT.resumePdf)
    expect(fit.items[0]!.logo!.color).toBe(brandColor(QUICK_START_DATA_TEXT.moapay))
    expect(fit.items.map((i) => [i.id, i.over, !!i.selected])).toEqual([['a', QUICK_START_DATA_TEXT.moapay, true], ['b', QUICK_START_DATA_TEXT.moapay, false], ['c', QUICK_START_DATA_TEXT.moapay, false], ['d', QUICK_START_DATA_TEXT.moapay, false]])
  })

  it('maps applications and pending offers', () => {
    const apps = [{ id: 'x', company: QUICK_START_DATA_TEXT.dotori, title: QUICK_START_DATA_TEXT.server, stage: 'INTERVIEW' }, { id: 'y', company: QUICK_START_DATA_TEXT.raon, title: QUICK_START_DATA_TEXT.app, stage: 'REJECTED' }] as Application[]
    expect(quickStartFrom('status', { applications: apps }, now).items.filter((i) => i.seg === 1).map((i) => [i.badge?.label, !!i.selected])).toEqual([[QUICK_START_DATA_TEXT.interview, true], [QUICK_START_DATA_TEXT.rejected, false]])
    const offer = (status: Offer['status']) =>
      ({ id: status, status, sender: { id: 's', displayName: QUICK_START_DATA_TEXT.ohJihyeon }, message: QUICK_START_DATA_TEXT.coffeeChatOffer, posting: null, createdAt: '2026-10-21T08:00:00' }) as unknown as Offer
    const reply = quickStartFrom('reply', { offers: [offer('SENT'), offer('ACCEPTED')] }, now)
    expect(reply.items).toMatchObject([{ id: 'SENT', title: QUICK_START_DATA_TEXT.ohJihyeon, body: QUICK_START_DATA_TEXT.coffeeChatOffer, badge: { label: QS_DATA_COPY.newOffer } }])
    registerMockBrandColors()
    expect(quickStartFrom('reply', { offers: [offer('SENT')] }, now).items[0]!.avatar!.color).toBe('#16191D')
  })

  it('leaves AI-suggested sheets empty', () => {
    expect(quickStartFrom('exp', {}, now).items).toEqual([])
    expect(quickStartFrom('calendar', {}, now)).toEqual({ items: [] })
  })

  it('fit sub joins location and career', () => {
    const gap = quickStartFrom('fit', { bookmarks: [posting('a', null)], recent: [] }, now)
    expect(gap.items[0]!.sub).toBe(QUICK_START_DATA_TEXT.gangnamYears)
    expect(gap.segments).toEqual([QUICK_START_DATA_TEXT.bookmarksOne, QS_DATA_COPY.recent])
    expect(gap.empty).toEqual([undefined, QS_DATA_COPY.recentEmpty])
  })

  it('recent segment hidden without a source', () => {
    expect(quickStartFrom('fit', { bookmarks: [posting('a', null)] }, now).segments).toBeUndefined()
    expect(quickStartFrom('coffee', { follows: [person('u1')] }, now).segments).toBeUndefined()
    const coffee = quickStartFrom('coffee', { follows: [person('u1')], recommended: [person('u2')] }, now)
    expect(coffee.segments).toEqual([QUICK_START_DATA_TEXT.followingOne, QS_DATA_COPY.hub])
    expect(coffee.items.map((i) => [i.id, i.seg ?? 0])).toEqual([['u1', 0], ['u2', 1]])
  })

  it('status segments split active', () => {
    const apps = [{ id: 'x', company: QUICK_START_DATA_TEXT.dotori, title: QUICK_START_DATA_TEXT.server, stage: 'INTERVIEW' }, { id: 'y', company: QUICK_START_DATA_TEXT.raon, title: QUICK_START_DATA_TEXT.app, stage: 'REJECTED' }] as Application[]
    const status = quickStartFrom('status', { applications: apps }, now)
    expect(status.segments).toEqual([QUICK_START_DATA_TEXT.inProgressOne, QUICK_START_DATA_TEXT.allTwo])
    expect(status.items.map((i) => [i.id, i.seg ?? 0])).toEqual([['x', 0], ['x', 1], ['y', 1]])
  })

  it('hub subs count careers and skills', () => {
    const profile = { careers: [{}, {}], skills: ['Kotlin', 'Spring', 'Kafka'] } as unknown as Profile
    const subs = (p?: Profile) => quickStartFrom('hub', { profile: p }, now).items.map((i) => i.sub)
    expect(subs(profile)).toEqual([QS_HUB_PARTS.headline.sub, QS_HUB_PARTS.intro.sub, QUICK_START_DATA_TEXT.twoCases, QUICK_START_DATA_TEXT.threeItems])
    expect(subs(undefined)).toEqual([QS_HUB_PARTS.headline.sub, QS_HUB_PARTS.intro.sub, undefined, undefined])
  })

  it('status lists passed under in-progress but leaves it unchecked', () => {
    const apps = [{ id: 'x', company: QUICK_START_DATA_TEXT.dotori, title: QUICK_START_DATA_TEXT.server, stage: 'OFFER' }, { id: 'y', company: QUICK_START_DATA_TEXT.raon, title: QUICK_START_DATA_TEXT.app, stage: 'APPLIED' }] as Application[]
    const status = quickStartFrom('status', { applications: apps }, now)
    expect(status.items.filter((i) => !i.seg).map((i) => [i.id, !!i.selected])).toEqual([['x', false], ['y', true]])
  })

  it('single-pick cards open with the first suggestion chosen', () => {
    const items = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }]
    expect(initialPicks({ layout: 'cards' }, items)).toEqual(['a'])
    expect(initialPicks({ layout: 'cards', multi: true }, items)).toEqual([])
    expect(initialPicks({ layout: 'pick' }, items)).toEqual([])
    expect(initialPicks({ layout: 'cards' }, [{ id: 'a', title: 'A' }, { id: 'b', title: 'B', selected: true }])).toEqual(['b'])
  })

  it('formats the material picker row meta', () => {
    expect(docMeta({ size: 2_400_000, createdAt: '2026-10-12T09:00:00' })).toBe(QUICK_START_DATA_TEXT.sizeOct12)
    expect(docMeta({ size: 640_000, createdAt: '2026-09-28T09:00:00' })).toBe(QUICK_START_DATA_TEXT.sizeSep28)
    expect(postingMeta(posting('a', '2026-11-03'), new Date('2026-10-21T09:00:00'))).toBe(QUICK_START_DATA_TEXT.gangnamCareerMeta)
    expect(postingMeta(posting('a', null, { careerMin: 0, careerMax: null }), new Date())).toBe(QUICK_START_DATA_TEXT.gangnamJunior)
  })
})

describe('startLink', () => {
  it('uses the copied link only while the field is empty', () => {
    expect(startLink('', 'https://careers.moapay.kr/jobs/1')).toBe('https://careers.moapay.kr/jobs/1')
    expect(startLink('  ', 'https://careers.moapay.kr/jobs/1')).toBe('https://careers.moapay.kr/jobs/1')
    expect(startLink('https://a.co/1', 'https://careers.moapay.kr/jobs/1')).toBe('https://a.co/1')
    expect(startLink('', '')).toBe('')
  })
})
