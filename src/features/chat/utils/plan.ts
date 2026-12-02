import { PLAN_COPY } from '../constants'
import type { PaymentGate, PlanKey } from '../types'

export const paymentGate = (pending: boolean, open: boolean): PaymentGate => (pending ? 'wait' : open ? 'buy' : 'closed')

export const planCardDisabled = (pending: boolean, key: PlanKey, current: string | undefined) => pending || key === 'FREE' || key === current

export const planBadge = (key: PlanKey, current: string | undefined) => (key === current ? PLAN_COPY.current : key === 'ULTRA' ? PLAN_COPY.recommended : null)

export const isTopPlan = (plan: string | undefined) => plan === 'ULTRA'
