import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { HOME_SNAPSHOT_VERSION } from '../constants'
import type { HomeSnapshot } from '../types'

vi.mock('../api/fetchers', () => ({ fetchHomePostings: vi.fn() }))

const h = vi.hoisted(() => ({ qc: null as QueryClient | null, refs: [] as { current: unknown }[], deps: [] as (readonly unknown[] | undefined)[], ref: 0, effect: 0 }))

vi.mock('react', () => ({
  useRef: <T>(current: T) => (h.refs[h.ref++] ??= { current }) as { current: T },
  useState: <T>(init: T) => [init, vi.fn()],
  useEffectEvent: <F>(fn: F) => fn,
  useEffect: (fn: () => unknown, deps?: readonly unknown[]) => {
    const i = h.effect++
    const prev = h.deps[i]
    if (prev && deps && deps.every((d, k) => Object.is(d, prev[k]))) return
    h.deps[i] = deps
    fn()
  },
}))
vi.mock('zustand', async () => {
  const { createStore } = await import('zustand/vanilla')
  return {
    create: <S>(init: () => S) => {
      const store = createStore(init)
      return Object.assign(<T>(select: (state: S) => T) => select(store.getState()), store)
    },
  }
})
vi.mock('@tanstack/react-query', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@tanstack/react-query')>()),
  useQueryClient: () => h.qc,
}))
const session = vi.hoisted(() => ({ userId: 'u1' as string | null }))
vi.mock('@/features/auth', () => ({ useSessionUserId: () => session.userId }))
vi.mock('@/features/bots', () => ({}))
vi.mock('@/features/consent', () => ({}))
vi.mock('@/features/hub', () => ({}))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/social', () => ({}))
vi.mock('@/shared/infrastructure', () => ({ hideSplash: vi.fn() }))
vi.mock('@/features/notifications', async () => {
  const { QUERY_KEYS } = await import('@/shared/infrastructure/query-keys')
  return {
    countUnread: () => 0,
    seedUnreadCount: (qc: QueryClient, count: number) => qc.setQueryData(QUERY_KEYS.notifications.unreadSeed, count),
  }
})
vi.mock('@/shared/infrastructure/text-file', () => ({}))
vi.mock('@/shared/infrastructure/snapshot-store', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/shared/infrastructure/snapshot-store')>()),
  clearSnapshot: vi.fn(),
  writeSnapshot: vi.fn(),
  readSnapshot: vi.fn(
    async (): Promise<HomeSnapshot> => ({
      version: HOME_SNAPSHOT_VERSION,
      savedAt: 1,
      sections: { latest: [], deadline: [], popular: [] },
      unreadCount: 4,
    }),
  ),
}))

const { useHomeSnapshotSync: snapshotSync } = await import('../hooks')

const render = () => {
  h.ref = 0
  h.effect = 0
  return snapshotSync()
}

describe('seeded unread count', () => {
  it('seeds the notifications cache with the snapshot count until sign-out drops it', async () => {
    h.qc = new QueryClient()
    render()
    await vi.waitFor(() => expect(render()).toBe(true))
    expect(h.qc.getQueryData(QUERY_KEYS.notifications.unreadSeed)).toBe(4)
    expect(h.qc.getQueryData(QUERY_KEYS.notifications.all)).toBeUndefined()
    session.userId = null
    render()
    expect(h.qc.getQueryData(QUERY_KEYS.notifications.unreadSeed)).toBeUndefined()
    session.userId = 'u1'
    expect(render()).toBe(false)
  })
})
