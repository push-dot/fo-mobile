import { ApiError } from '@push/api-client'
import { REAUTH_REQUIRED } from '../constants'

export const needsReauth = (error: unknown) => error instanceof ApiError && error.code === REAUTH_REQUIRED
