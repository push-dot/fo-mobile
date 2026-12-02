import { queryOptions, useQuery, type QueryClient } from '@tanstack/react-query'
import type { AppNotification, ListEnvelope, Posting } from '@push/api-client'
import type { SectionKind } from '@/features/jobs'
import { usePrefetchBotList } from '@/features/bots'
import { usePrefetchConsents } from '@/features/consent'
import { usePrefetchProfileList } from '@/features/hub'
import { usePrefetchMyTab } from '@/features/my'
import { countUnread, seedUnreadCount } from '@/features/notifications'
import { usePrefetchPosts } from '@/features/social'
import { clearSnapshot, isGateCurrent, readSnapshot, writeSnapshot } from '@/shared/infrastructure/snapshot-store'
import type { PersistGate } from '@/shared/infrastructure/types'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { HOME_SECTION_KINDS, HOME_SNAPSHOT_DIR, HOME_SNAPSHOT_VERSION, HYDRATED_QUERY_UPDATED_AT } from '../constants'
import type { HomeSnapshot } from '../types'
import { fetchHomePostings } from './fetchers'
import { expandHomeSnapshot, parseHomeSnapshot, shrinkHomeSnapshotPayload } from './schemas'

export const homePostingsQuery = (kind: SectionKind) =>
  queryOptions({ queryKey: [...QUERY_KEYS.postings.home, kind], queryFn: () => fetchHomePostings(kind) })

export const useHomePostings = (kind: SectionKind) => useQuery(homePostingsQuery(kind))

export const isHomeQueryKey = (key: readonly unknown[]) =>
  (key[0] === QUERY_KEYS.postings.home[0] && key[1] === QUERY_KEYS.postings.home[1]) || key[0] === QUERY_KEYS.notifications.all[0]

export const removeHomeQueries = (qc: QueryClient) => {
  for (const kind of HOME_SECTION_KINDS) {
    qc.removeQueries({ queryKey: homePostingsQuery(kind).queryKey })
  }
  qc.removeQueries({ queryKey: QUERY_KEYS.notifications.all })
}

export const hydrateHomeQueries = (qc: QueryClient, snapshot: HomeSnapshot) => {
  const { sections } = expandHomeSnapshot(snapshot)
  for (const kind of HOME_SECTION_KINDS) {
    qc.setQueryData(homePostingsQuery(kind).queryKey, sections[kind], { updatedAt: HYDRATED_QUERY_UPDATED_AT })
  }
  seedUnreadCount(qc, snapshot.unreadCount)
  void qc.invalidateQueries({ queryKey: QUERY_KEYS.postings.home })
}

export const collectHomeSnapshotPayload = (qc: QueryClient, savedAt = Date.now()) => {
  const sections = {} as Record<SectionKind, ListEnvelope<Posting>>
  for (const kind of HOME_SECTION_KINDS) {
    const { queryKey } = homePostingsQuery(kind)
    if (qc.getQueryState(queryKey)?.dataUpdatedAt === HYDRATED_QUERY_UPDATED_AT) return null
    const data = qc.getQueryData(queryKey)
    if (!data) return null
    sections[kind] = data
  }
  const notifications = qc.getQueryData<ListEnvelope<AppNotification>>(QUERY_KEYS.notifications.all)
  if (!notifications) return null
  return shrinkHomeSnapshotPayload(sections, countUnread(notifications), savedAt)
}

export const readHomeSnapshot = (userId: string, now = Date.now()) =>
  readSnapshot(HOME_SNAPSHOT_DIR, userId, (raw) => parseHomeSnapshot(raw, now))

export const persistHomeSnapshotIfCurrent = async (qc: QueryClient, userId: string, generation: number, gate: PersistGate) => {
  if (!isGateCurrent(gate, userId, generation)) return
  const payload = collectHomeSnapshotPayload(qc)
  if (!payload) return
  await writeSnapshot(HOME_SNAPSHOT_DIR, userId, { version: HOME_SNAPSHOT_VERSION, ...payload })
}

export const clearHomeSnapshot = (userId: string) => clearSnapshot(HOME_SNAPSHOT_DIR, userId)

export const usePrefetchTabQueries = () => {
  const prefetchProfiles = usePrefetchProfileList()
  const prefetchPosts = usePrefetchPosts()
  const prefetchBots = usePrefetchBotList()
  const prefetchMy = usePrefetchMyTab()
  const prefetchConsents = usePrefetchConsents()
  return (...hub: Parameters<typeof prefetchProfiles>) => {
    prefetchProfiles(...hub)
    prefetchPosts(null)
    prefetchBots()
    prefetchMy()
    prefetchConsents()
  }
}
