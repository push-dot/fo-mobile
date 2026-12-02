import type { StreamEvent } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { fromStream } from '../api/schemas'
import { errorText } from '../utils/stream'
import { framesOf } from './frames'
import { QUEUE_BUSY_COPY } from '../constants'
import { QUEUE_BUSY_MESSAGE_TEXT } from './constants'

vi.mock('@/features/my', () => ({}))

const frames = (...evs: StreamEvent[]) => framesOf(...evs)

const collect = async <T>(source: AsyncIterable<T>) => {
  const out: T[] = []
  for await (const item of source) out.push(item)
  return out
}

describe('QUEUE_BUSY with reason BILLING_LOCKED', () => {
  it('uses the same billing line as the web stream error', async () => {
    expect(errorText('QUEUE_BUSY', 5, 'BILLING_LOCKED')).toBe(
      QUEUE_BUSY_MESSAGE_TEXT.organizingPayment,
    )
    expect(errorText('QUEUE_BUSY', 12)).toBe(QUEUE_BUSY_MESSAGE_TEXT.tooManyRequests)
    expect(errorText('QUEUE_BUSY', undefined, 'BILLING_LOCKED')).toBe(
      QUEUE_BUSY_COPY.plain,
    )
    const out = await collect(
      fromStream(
        frames({
          type: 'error',
          error: {
            code: 'QUEUE_BUSY',
            message: 'billing is busy',
            details: { retryAfterSec: 5, ahead: 0, reason: 'BILLING_LOCKED' },
          },
        }),
        vi.fn(),
      ),
    )
    expect(out).toMatchObject([
      {
        type: 'error',
        code: 'QUEUE_BUSY',
        text: QUEUE_BUSY_MESSAGE_TEXT.organizingPayment,
      },
    ])
  })
})
