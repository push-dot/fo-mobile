import { queryOptions, skipToken, useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import type { AppNotification } from '@push/api-client'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { countUnread } from '../utils'
import { fetchNotice, fetchNotifications, readNotifications, registerPushDevice, removePushDevice } from './fetchers'
import type { PushDeviceRegistration } from '../types'

export const notificationsQuery = queryOptions({ queryKey: QUERY_KEYS.notifications.all, queryFn: fetchNotifications })

export const useNotifications = () => useQuery(notificationsQuery)

export const noticeQuery = queryOptions({ queryKey: QUERY_KEYS.notifications.notice, queryFn: fetchNotice })

export const useNotice = () => useQuery(noticeQuery)

const unreadSeedQuery = queryOptions<number>({ queryKey: QUERY_KEYS.notifications.unreadSeed, queryFn: skipToken })

export const seedUnreadCount = (qc: QueryClient, count: number) => qc.setQueryData(unreadSeedQuery.queryKey, count)

export const useUnreadCount = () => {
  const { data } = useNotifications()
  const seeded = useQuery(unreadSeedQuery).data ?? 0
  return data ? countUnread(data) : seeded
}

export const useReadNotifications = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: readNotifications,
    onMutate: async (ids: string[] | 'all') => {
      await qc.cancelQueries({ queryKey: QUERY_KEYS.notifications.all, exact: true })
      const prev = qc.getQueryData(notificationsQuery.queryKey)
      if (prev) {
        const readAt = new Date().toISOString()
        const hit = (n: AppNotification) => !n.readAt && (ids === 'all' || ids.includes(n.id))
        qc.setQueryData(notificationsQuery.queryKey, { ...prev, data: prev.data.map((n) => (hit(n) ? { ...n, readAt } : n)) })
      }
      return prev
    },
    onError: (_e, _ids, prev) => {
      if (prev) qc.setQueryData(notificationsQuery.queryKey, prev)
    },
    onSettled: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.notifications.all, exact: true }),
  })
}

export const useRegisterPushDevice = () =>
  useMutation({ mutationFn: ({ token, platform }: PushDeviceRegistration) => registerPushDevice(token, platform) })

export const useRemovePushDevice = () => useMutation({ mutationFn: removePushDevice })
