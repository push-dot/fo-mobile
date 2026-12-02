import { ApiError } from '@push/api-client'
import { CONSENT_REQUIRED_STATUS } from '../constants'

export const isConsentRequired = (err: unknown) =>
  err instanceof ApiError && err.status === CONSENT_REQUIRED_STATUS && err.code === 'CONSENT_REQUIRED'
