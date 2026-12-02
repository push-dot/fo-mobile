import { TEST_COPY } from '../__tests__/constants'
import { describe, expect, it } from 'vitest'
import type { Bot } from '../types'
import { companyNames } from './companies'

const bot = (kind: 'push' | 'company', name: string) => ({ kind, name }) as Bot

describe('companyNames', () => {
  it('skips the Push Bot and repeats and keeps order', () => {
    expect(companyNames([bot('push', 'Push Bot'), bot('company', TEST_COPY.moapay), bot('company', TEST_COPY.dotori), bot('company', TEST_COPY.moapay)])).toEqual([TEST_COPY.moapay, TEST_COPY.dotori])
  })

  it('is empty before the list loads', () => {
    expect(companyNames(undefined)).toEqual([])
  })
})
