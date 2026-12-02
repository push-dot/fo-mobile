import { ApiError } from '@push/api-client'
import type { BotErrorCopy, BotErrorKind } from '../types'
import { BOT_ERROR_COPY as E, BOT_ERROR_KIND } from '../constants'

export const botErrorKind = (e: unknown): BotErrorKind => (e instanceof ApiError ? (BOT_ERROR_KIND[e.code] ?? 'other') : 'other')

const limitCopy = (e: unknown) => {
  const details = e instanceof ApiError ? e.details : undefined
  const limit = Number(details?.limit)
  const plan = details?.plan != null ? String(details.plan) : ''
  if (Number.isInteger(limit) && plan) return { title: E.limitTitle, body: `${plan}${E.limitBodyMid}${limit}${E.limitBodyTail}` }
  return { title: E.limitTitle, body: E.limitBody }
}

const COPY_OF: Record<BotErrorKind, (e: unknown) => BotErrorCopy> = {
  limit: limitCopy,
  protected: () => E.protected,
  conflict: () => E.conflict,
  other: () => E.fallback,
}

export const botErrorCopy = (e: unknown): BotErrorCopy => COPY_OF[botErrorKind(e)](e)
