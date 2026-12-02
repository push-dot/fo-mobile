import { ApiError } from '@push/api-client'
import { INVALID_REFRESH_CODES } from './constants'

export const isRefreshAuthFailure = (error: unknown): boolean => {
  if (!(error instanceof ApiError)) return false
  if (error.status === 401 || error.status === 403) return true
  return INVALID_REFRESH_CODES.has(error.code)
}
