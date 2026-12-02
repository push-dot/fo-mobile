import { partialMatchKey } from '@tanstack/react-query'
import { describe, expect, it } from 'vitest'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'

describe('QUERY_KEYS.me.chatDocs', () => {
  it('refreshes when my sources are invalidated', () => {
    expect(partialMatchKey(QUERY_KEYS.me.chatDocs, ['me', 'sources'])).toBe(true)
  })
})
