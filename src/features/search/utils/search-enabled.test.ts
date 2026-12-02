import { describe, expect, it } from 'vitest'
import { searchEnabled } from './search-enabled'
import { TEST_COPY } from '../__tests__/constants'

describe('searchEnabled', () => {
  it('is false when the query is empty', () => {
    expect(searchEnabled('', true)).toBe(false)
    expect(searchEnabled('', false)).toBe(false)
  })

  it('follows the active tab flag when the query has text', () => {
    expect(searchEnabled(TEST_COPY.kakao, true)).toBe(true)
    expect(searchEnabled(TEST_COPY.kakao, false)).toBe(false)
  })
})
