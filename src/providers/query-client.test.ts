import { ApiError } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { shouldRetry } from './query-client'
import { TEST_COPY } from './__tests__/constants'

describe('shouldRetry', () => {
  it('does not retry a 4xx', () => {
    for (const status of [400, 401, 403, 404, 499]) expect(shouldRetry(0, new ApiError('x', 'E', status))).toBe(false)
  })

  it('retries a 5xx and a network error twice', () => {
    expect(shouldRetry(0, new ApiError('x', 'E', 500))).toBe(true)
    expect(shouldRetry(1, new TypeError('network'))).toBe(true)
    expect(shouldRetry(2, new TypeError('network'))).toBe(false)
  })
})

describe('session clearing', () => {
  it('cancels and clears the query cache before the session is dropped', async () => {
    const { onSessionClearing, runSessionClearing } = await import('@/shared/infrastructure/session-events')
    const { clearQueryCache, queryClient } = await import('./query-client')
    onSessionClearing(clearQueryCache)
    queryClient.setQueryData(['me', 'profile'], { displayName: TEST_COPY.previousAccount })
    await runSessionClearing()
    expect(queryClient.getQueryData(['me', 'profile'])).toBeUndefined()
  })
})
