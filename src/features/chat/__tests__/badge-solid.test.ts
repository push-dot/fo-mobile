import type { Application, ApplicationStage, Offer, OfferStatus } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { mockFetch } from '@/mock/server'
import '@/mock/chat'
import { QUICK_STARTS } from '../constants'
import type { QsData } from '../types'
import { quickStartFrom } from '../api/schemas'
import { BADGE_SOLID_TEXT } from './constants'
import type { DataOf } from './types'

vi.mock('@/features/my', async () => {
  const { MY_MOCK } = await import('./constants')
  return { dday: () => MY_MOCK.dday, stageSolid: (stage: string) => MY_MOCK.solidStages.includes(stage) }
})

const STAGES = Object.keys({
  DISCOVERED: 1, PREPARING: 1, READY: 1, APPLIED: 1, SCREENING: 1, INTERVIEW: 1, OFFER: 1, ACCEPTED: 1, REJECTED: 1, WITHDRAWN: 1,
} satisfies Record<ApplicationStage, 1>) as ApplicationStage[]
const OFFER_STATUSES = Object.keys({ SENT: 1, READ: 1, ACCEPTED: 1, DECLINED: 1 } satisfies Record<OfferStatus, 1>) as OfferStatus[]

const labelWasSolid = (label: string) => label === BADGE_SOLID_TEXT.passed || label === BADGE_SOLID_TEXT.accepted

describe('badge solid parity with the old label match', () => {
  it('fills quick-start badges built from live data exactly where the label matched', () => {
    const applications = STAGES.map((stage) => ({ id: stage, company: BADGE_SOLID_TEXT.dotori, title: BADGE_SOLID_TEXT.server, stage })) as Application[]
    const offers = OFFER_STATUSES.map((status) => ({ id: status, status, sender: { displayName: BADGE_SOLID_TEXT.ohJihyeon }, message: '', createdAt: '2026-10-20T09:00:00Z' })) as unknown as Offer[]
    const badges = [...quickStartFrom('status', { applications }, new Date()).items, ...quickStartFrom('reply', { offers }, new Date()).items].flatMap((i) => (i.badge ? [i.badge] : []))
    expect(badges.length).toBeGreaterThan(STAGES.length)
    for (const b of badges) expect(!!b.solid, b.label).toBe(labelWasSolid(b.label))
  })

  it('fills mock quick-start badges exactly where the label matched', async () => {
    const badges = []
    for (const { key } of QUICK_STARTS) {
      const res = await mockFetch(new Request(`http://x/api/v1/chat/quick-starts/${key}`))
      const { data } = (await res.json()) as DataOf<QsData>
      badges.push(...data.items.flatMap((i) => (i.badge ? [i.badge] : [])))
    }
    expect(badges.some((b) => b.label === BADGE_SOLID_TEXT.passed)).toBe(true)
    for (const b of badges) expect(!!b.solid, b.label).toBe(labelWasSolid(b.label))
  })
})
