import { ApiError } from '@push/api-client'
import { CITED_ERROR_STATUS } from '../constants'

export const isCitedError = (error: unknown) => error instanceof ApiError && error.status === CITED_ERROR_STATUS
