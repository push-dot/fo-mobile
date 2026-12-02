import { describe, expect, it } from 'vitest'
import { MEMORY_MAX } from '../constants'
import { memoryCount, memoryDraft } from '../utils/memories'
import { MEMORIES_TEXT } from './constants'

describe('memory utils', () => {
  it('shows the count only once the list loaded', () => {
    expect(memoryCount(undefined)).toBeUndefined()
    expect(memoryCount([])).toBe(MEMORIES_TEXT.zeroItems)
    expect(memoryCount([1, 2, 3])).toBe(MEMORIES_TEXT.threeItems)
  })

  it('saves a trimmed, changed text within the limit', () => {
    expect(memoryDraft(MEMORIES_TEXT.remoteThreePadded, MEMORIES_TEXT.remoteTwo)).toBe(MEMORIES_TEXT.remoteThree)
    expect(memoryDraft('   ', 'a')).toBeNull()
    expect(memoryDraft(MEMORIES_TEXT.seemsPadded, MEMORIES_TEXT.seems)).toBeNull()
    expect(memoryDraft(MEMORIES_TEXT.subject.repeat(MEMORY_MAX), 'a')).toHaveLength(MEMORY_MAX)
    expect(memoryDraft(MEMORIES_TEXT.subject.repeat(MEMORY_MAX + 1), 'a')).toBeNull()
  })
})
