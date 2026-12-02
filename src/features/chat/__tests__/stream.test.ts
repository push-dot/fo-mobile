import type { StreamEvent } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { fromStream } from '../api/schemas'
import { framesOf } from './frames'
import { ERROR_TEXT } from '../constants'
import { STREAM_TEXT } from './constants'

vi.mock('@/features/my', () => ({}))

const frames = (...evs: StreamEvent[]) => framesOf(...evs)
const collect = async <T,>(g: AsyncIterable<T>) => {
  const out: T[] = []
  for await (const x of g) out.push(x)
  return out
}

describe('fromStream', () => {
  it('maps frames and resumes a cut stream from the last seq', async () => {
    const resume = vi.fn((after?: number) =>
      after === 2 ? frames({ type: 'token', text: STREAM_TEXT.politeEnding, seq: 3 }, { type: 'done', operation: null, seq: 4 }) : frames(),
    )
    const out = await collect(fromStream(frames({ type: 'status', text: STREAM_TEXT.reading, seq: 1 }, { type: 'token', text: STREAM_TEXT.okStem, seq: 2 }), resume))
    expect(out).toEqual([
      { type: 'status', verbs: [STREAM_TEXT.reading] },
      { type: 'token', text: STREAM_TEXT.okStem },
      { type: 'token', text: STREAM_TEXT.politeEnding },
      { type: 'done', at: 0 },
    ])
    expect(resume).toHaveBeenCalledTimes(1)
    expect(resume).toHaveBeenCalledWith(2)
  })

  it('stops on error, on an empty resume, and when there is no seq to resume from', async () => {
    const resume = vi.fn(() => frames())
    const err = await collect(fromStream(frames({ type: 'error', error: { code: 'FEATURE_DISABLED', message: '' } }), resume))
    expect(err).toMatchObject([{ type: 'error', text: ERROR_TEXT.FEATURE_DISABLED }])
    expect(resume).not.toHaveBeenCalled()
    expect(await collect(fromStream(frames({ type: 'token', text: 'a', seq: 1 }), resume))).toEqual([{ type: 'token', text: 'a' }])
    expect(resume).toHaveBeenCalledTimes(1)
    expect(await collect(fromStream(frames({ type: 'token', text: 'b' }), resume))).toEqual([{ type: 'token', text: 'b' }])
    expect(resume).toHaveBeenCalledTimes(1)
  })
})
