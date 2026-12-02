import { stageBadge, type ApplicationStage, type OfferStatus } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { DDAY_PREFIX, TONES } from '../constants'
import { dday, offerBadge, stageSolid } from '../utils'
import { TEST_COPY } from './constants'

const STAGES = Object.keys({
  DISCOVERED: 1, PREPARING: 1, READY: 1, APPLIED: 1, SCREENING: 1, INTERVIEW: 1, OFFER: 1, ACCEPTED: 1, REJECTED: 1, WITHDRAWN: 1,
} satisfies Record<ApplicationStage, 1>) as ApplicationStage[]
const OFFER_STATUSES = Object.keys({ SENT: 1, READ: 1, ACCEPTED: 1, DECLINED: 1 } satisfies Record<OfferStatus, 1>) as OfferStatus[]

describe('badge solid parity with the old label match', () => {
  it('fills a stage badge exactly when its label is passed', () => {
    for (const s of STAGES) expect(stageSolid(s), s).toBe(stageBadge(s) === TEST_COPY.passed)
  })

  it('fills an offer badge exactly when its label is accepted', () => {
    for (const status of OFFER_STATUSES)
      for (const box of ['received', 'sent'] as const) {
        const badge = offerBadge({ status }, box)
        expect(badge.solid, `${status} ${box}`).toBe(badge.label === TEST_COPY.accepted)
      }
  })
})

describe('values the chat feature reads from my', () => {
  it('counts the days left to a deadline by calendar day', () => {
    expect(dday('2026-11-03', new Date('2026-10-21T09:00:00'))).toBe(`${DDAY_PREFIX}13`)
  })

  it('lists the tones as-is first, then the five tone names', () => {
    expect(TONES).toEqual([
      { key: 'as_is', label: TEST_COPY.asIs },
      { key: 'professional', label: TEST_COPY.professional },
      { key: 'confident', label: TEST_COPY.confident },
      { key: 'concise', label: TEST_COPY.concise },
      { key: 'technical', label: TEST_COPY.technical },
      { key: 'friendly', label: TEST_COPY.friendly },
    ])
  })
})
