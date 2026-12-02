import { describe, expect, it, vi } from 'vitest'
import type { BillingStatus } from '@push/api-client'
import { MICRO_CREDITS_PER_CREDIT } from '../constants'
import { accountFromBilling } from '../api/schemas'

vi.mock('@/features/my', () => ({}))

const M = MICRO_CREDITS_PER_CREDIT
const billing = (more: Partial<BillingStatus> = {}): BillingStatus => ({
  subscriptionStatus: 'ACTIVE',
  plan: 'PRO',
  periodEndsAt: null,
  balanceMicroCredits: 0,
  reservedMicroCredits: 0,
  monthlyMicroCredits: 5000 * M,
  spentMicroCredits: 3200 * M,
  ...more,
})

describe('accountFromBilling', () => {
  it('turns micro credits into credits', () => {
    expect(accountFromBilling(billing()).credits).toEqual({ used: 3200, total: 5000 })
  })

  it('carries plan, payments and refill date as before', () => {
    const account = accountFromBilling(billing({ plan: null, monthlyMicroCredits: 0, paymentsEnabled: false, creditsRefillAt: '2026-12-01T00:00:00Z' }))
    expect(account).toEqual({ plan: 'FREE', credits: null, paymentsEnabled: false, creditsRefillAt: '2026-12-01T00:00:00Z' })
  })
})
