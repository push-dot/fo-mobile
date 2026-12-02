import type {
  Offer,
  UserRef,
} from '@push/api-client'
import { ME_BASE_COPY, MOCK_ME_NAME } from './constants'
import { MOCK_USER_ID, page } from './server'

export const ME: UserRef = { id: MOCK_USER_ID, displayName: MOCK_ME_NAME, avatarUrl: null }
export const ME_SENDER: Offer['sender'] = { ...ME, avatarUrl: null, companyName: null, headline: '' }
export const ago = (ms: number) => new Date(Date.now() - ms).toISOString()
export const H = 3_600_000
export const D = 24 * H
export const on = (m: number, d: number, h = 12, min = 0) => new Date(2026, m - 1, d, h, min).toISOString()
export const withTotal = <T>(items: T[], query: URLSearchParams, total: number) => {
  const r = page(items, query)
  return { ...r, page: { ...r.page, total } }
}

export const notFound = {
  status: 404,
  body: { error: { code: 'NOT_FOUND', message: ME_BASE_COPY.offerNotFound } },
}
