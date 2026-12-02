import { BILLING_LOCKED_REASON, QUEUE_BUSY_COPY } from '../constants'

export const queueBusyText = (sec: number) => `${QUEUE_BUSY_COPY.busyPrefix} ${sec}${QUEUE_BUSY_COPY.retrySuffix}`

export const billingLockedText = (sec: number) => `${QUEUE_BUSY_COPY.billingPrefix} ${sec}${QUEUE_BUSY_COPY.retrySuffix}`

export const queueBusyMessage = (retryAfterSec?: number, reason?: unknown) => {
  if (retryAfterSec && reason === BILLING_LOCKED_REASON) return billingLockedText(retryAfterSec)
  if (retryAfterSec) return queueBusyText(retryAfterSec)
  return QUEUE_BUSY_COPY.plain
}
