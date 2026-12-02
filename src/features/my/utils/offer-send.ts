import { ApiError } from '@push/api-client'
import { OFFER_BLOCKED_CODE, OFFER_BLOCKED_TITLE, OFFER_FAIL_TITLE } from '../constants'
import type { FailedSend } from '../types'

export const failedSend = (body: string, e: unknown, key: string): FailedSend => ({
  key,
  body,
  blocked: e instanceof ApiError && e.code === OFFER_BLOCKED_CODE,
})

export const failedLine = (f: FailedSend) => ({
  title: f.blocked ? OFFER_BLOCKED_TITLE : OFFER_FAIL_TITLE,
  retry: !f.blocked,
})

export const composerClosed = (failed: FailedSend[], canSend?: boolean) => canSend === false || failed.some((f) => f.blocked)
