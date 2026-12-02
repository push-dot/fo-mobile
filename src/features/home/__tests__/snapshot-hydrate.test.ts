import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { HOME_SNAPSHOT_VERSION, HYDRATED_QUERY_UPDATED_AT } from '../constants'
import { collectHomeSnapshotPayload, hydrateHomeQueries, removeHomeQueries } from '../api/hooks'
import type { HomeSnapshot } from '../types'
import { TEST_COPY } from './constants'

vi.mock('@/shared/infrastructure/text-file', () => ({}))

vi.mock('../api/fetchers', () => ({ fetchHomePostings: vi.fn() }))
vi.mock('@/features/bots', () => ({}))
vi.mock('@/features/consent', () => ({}))
vi.mock('@/features/hub', () => ({}))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/social', () => ({}))
vi.mock('@/features/notifications', async () => {
  const { QUERY_KEYS } = await import('@/shared/infrastructure/query-keys')
  const { countUnread } = await import('@/features/notifications/utils/rows')
  return { countUnread, seedUnreadCount: (qc: { setQueryData: (k: unknown, v: unknown) => void }, n: number) => qc.setQueryData(QUERY_KEYS.notifications.unreadSeed, n) }
})


const snapshot: HomeSnapshot = {
  version: HOME_SNAPSHOT_VERSION,
  savedAt: 1_700_000_000_000,
  sections: {
    latest: [{ id: 'a', company: 'A', title: 't', imageUrl: null, location: TEST_COPY.seoul, careerMin: 0, careerMax: null, bookmarked: false }],
    deadline: [{ id: 'b', company: 'B', title: 't2', imageUrl: null, location: TEST_COPY.busan, careerMin: 1, careerMax: 2, bookmarked: true }],
    popular: [{ id: 'c', company: 'C', title: 't3', imageUrl: null, location: TEST_COPY.daejeon, careerMin: 3, careerMax: null, bookmarked: false }],
  },
  unreadCount: 4,
}

describe('home snapshot hydrate', () => {
  it('seeds react-query with stale cache rows so a refetch runs', () => {
    const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000 } } })
    const invalidate = vi.spyOn(qc, 'invalidateQueries')
    hydrateHomeQueries(qc, snapshot)
    expect(qc.getQueryState(['postings', 'home', 'latest'])?.dataUpdatedAt).toBe(HYDRATED_QUERY_UPDATED_AT)
    expect(Date.now() - (qc.getQueryState(['postings', 'home', 'latest'])?.dataUpdatedAt ?? 0)).toBeGreaterThan(30_000)
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['postings', 'home'] })
    expect(invalidate).not.toHaveBeenCalledWith({ queryKey: ['notifications'] })
    expect(qc.getQueryData(['notifications'])).toBeUndefined()
  })

  it('drops home queries so another user cannot see leftover cache', () => {
    const qc = new QueryClient()
    hydrateHomeQueries(qc, snapshot)
    removeHomeQueries(qc)
    expect(qc.getQueryData(['postings', 'home', 'popular'])).toBeUndefined()
    expect(collectHomeSnapshotPayload(qc)).toBeNull()
  })

  it('does not save hydrated sections again under a new timestamp', () => {
    const qc = new QueryClient()
    hydrateHomeQueries(qc, snapshot)
    qc.setQueryData(['notifications'], { data: [], page: { nextCursor: null, hasMore: false } })
    expect(collectHomeSnapshotPayload(qc, 99)).toBeNull()
  })

  it('collects a trimmed snapshot once every home query has fetched', () => {
    const qc = new QueryClient()
    hydrateHomeQueries(qc, snapshot)
    for (const kind of ['latest', 'deadline', 'popular'] as const) {
      qc.setQueryData(['postings', 'home', kind], qc.getQueryData(['postings', 'home', kind]))
    }
    const unread = { id: 'n1', readAt: null }
    qc.setQueryData(['notifications'], { data: [unread, { id: 'n2', readAt: '2026-01-01' }, unread], page: { nextCursor: null, hasMore: false } })
    expect(collectHomeSnapshotPayload(qc, 99)).toMatchObject({
      savedAt: 99,
      unreadCount: 2,
      sections: { latest: [{ id: 'a' }], popular: [{ id: 'c' }] },
    })
  })
})
