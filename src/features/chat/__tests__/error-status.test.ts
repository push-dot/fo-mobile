import { describe, expect, it, vi } from 'vitest'
import { DEFAULT_ERROR_TEXT, DISCONNECT_REASON } from '../constants'
import { mapEvent } from '../api/schemas'
import { errorReason } from '../utils/stream'
import { noticeBubble } from '../utils/status-line'
import { ERROR_STATUS_TEXT } from './constants'

vi.mock('@/features/my', () => ({}))

const errorFrame = (code: string, details?: Record<string, unknown>) =>
  ({ type: 'error', seq: 4, error: { code, message: code, ...(details ? { details } : {}) } }) as Parameters<typeof mapEvent>[0]

describe('a run error drawn as a bubble (ChatBotStatusError)', () => {
  it('carries the reason of a code the app has no sentence for', () => {
    expect(mapEvent(errorFrame('DISCONNECTED', { reason: DISCONNECT_REASON }))).toEqual([
      { type: 'error', id: 'err-4', text: DEFAULT_ERROR_TEXT, code: 'DISCONNECTED', reason: DISCONNECT_REASON },
    ])
  })

  it('leaves the sentence-only errors as lines of their own', () => {
    expect(errorReason('NOT_CONFIGURED', ERROR_STATUS_TEXT.maintenance)).toBeUndefined()
    expect(errorReason('QUEUE_BUSY', ERROR_STATUS_TEXT.in12Seconds)).toBeUndefined()
    expect(errorReason('DISCONNECTED', undefined)).toBeUndefined()
    expect(mapEvent(errorFrame('UNKNOWN'))[0]).not.toHaveProperty('reason')
  })

  it('draws the work-failed line as one bubble sentence with the reason inside it', () => {
    expect(noticeBubble({ kind: 'error', code: 'DISCONNECTED', reason: DISCONNECT_REASON })).toEqual({ text: ERROR_STATUS_TEXT.connectionLostRetry })
  })
})
