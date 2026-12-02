import { TEST_COPY } from '../__tests__/constants'
import { describe, expect, it } from 'vitest'
import { limitRowMeta } from './limit-row'

describe('limit row meta', () => {
  it('joins the posting title and the time with a middle dot', () => {
    expect(limitRowMeta(TEST_COPY.backendEngineer, TEST_COPY.yesterday)).toBe(TEST_COPY.backendYesterday)
  })

  it('shows the time alone when the posting is gone', () => {
    expect(limitRowMeta(null, TEST_COPY.oct28)).toBe(TEST_COPY.oct28)
    expect(limitRowMeta(undefined, TEST_COPY.yesterday)).toBe(TEST_COPY.yesterday)
    expect(limitRowMeta('', TEST_COPY.yesterday)).toBe(TEST_COPY.yesterday)
  })
})
