import { DEFAULT_ERROR_TEXT, ERROR_TEXT, QUEUE_BUSY_CODE } from '../constants'
import { queueBusyMessage } from './queue-busy'

export const errorReason = (code: string | undefined, reason: unknown) =>
  code !== QUEUE_BUSY_CODE && !(code && ERROR_TEXT[code]) && typeof reason === 'string' && reason ? reason : undefined

export const errorText = (code?: string, retryAfterSec?: number, reason?: unknown) =>
  code === QUEUE_BUSY_CODE ? queueBusyMessage(retryAfterSec, reason) : (code && ERROR_TEXT[code]) || DEFAULT_ERROR_TEXT
