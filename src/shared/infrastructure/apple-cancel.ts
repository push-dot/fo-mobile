import type { ErrorWithCode } from './types'

export const isAppleCancel = (error: unknown) =>
  typeof error === 'object' && error !== null && 'code' in error && (error as ErrorWithCode).code === 'ERR_REQUEST_CANCELED'
