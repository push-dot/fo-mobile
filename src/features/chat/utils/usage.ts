import { PLAN_REQUIRED_COPY, USAGE_EXHAUSTED_CODES } from '../constants'

export const planRequired = (plan: string | undefined, paymentsOpen = true) => (plan === undefined || !paymentsOpen ? PLAN_REQUIRED_COPY.bare : PLAN_REQUIRED_COPY.open)

export const isUsageExhausted = (code?: string) => !!code && USAGE_EXHAUSTED_CODES.has(code)
