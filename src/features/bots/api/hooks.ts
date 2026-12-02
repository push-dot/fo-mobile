import { keepPreviousData, queryOptions, skipToken, useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { fetchPosting, searchPostings } from '@/features/jobs'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { BOT_POSTING_SEARCH_LIMIT } from '../constants'
import type { Bot, BotAddress, BotCacheSnapshot, BotColor, BotId, BotList, BotMutationOptions, BotPatch, BotProfile, BotSchedule, BotsOptions, CompanyBot, NewSchedule, RevokeSiteVars, ScheduleToggleVars, ScheduleVars } from '../types'
import { pollIntervalOf } from '../utils/live-state'
import {
  checkLink,
  createBot,
  createSchedule,
  deleteBot,
  deleteSchedule,
  fetchBotProfile,
  fetchBots,
  fetchSchedules,
  findBotForPosting,
  markBotRead,
  revokeAllowedSite,
  searchBots,
  setScheduleEnabled,
  updateBot,
} from './fetchers'
import { postingPickOf, toPostingRows } from './schemas'


const BOTS = QUERY_KEYS.bots.all
const LIST = QUERY_KEYS.bots.list
const detailKey = (address: BotAddress) => [...BOTS, 'detail', address] as const

export const botListQuery = queryOptions({ queryKey: LIST, queryFn: fetchBots })

export const usePrefetchBotList = () => {
  const qc = useQueryClient()
  return () => void qc.prefetchQuery(botListQuery)
}

export const useBots = ({ live = false }: BotsOptions = {}) => {
  const q = useQuery({ ...botListQuery, refetchInterval: (query) => pollIntervalOf(query.state.data?.bots, live) })
  const { refetch } = q
  const wasLive = useRef(live)
  useEffect(() => {
    if (live && !wasLive.current) void refetch()
    wasLive.current = live
  }, [live, refetch])
  return { data: q.data?.bots, limit: q.data?.limit, isLoading: q.isLoading, isError: q.isError, refetch: () => void refetch() }
}

const listed = (list: BotList | undefined, address: BotAddress) =>
  list?.bots.find((b) => (address === 'push' ? b.kind === 'push' : b.id === address))

export const useBotProfile = (address: BotAddress) => {
  const q = useQuery({ queryKey: detailKey(address), queryFn: () => fetchBotProfile(address) })
  return { data: q.data, isLoading: q.isLoading, isFetching: q.isFetching, isError: q.isError, refetch: () => void q.refetch() }
}

export const useBot = (address: BotAddress) => {
  const list = useQuery(botListQuery)
  const cached = listed(list.data, address)
  const one = useQuery({ queryKey: detailKey(address), queryFn: () => fetchBotProfile(address), enabled: !cached })
  const data = cached ?? one.data?.bot
  return { data, isLoading: !data && one.isLoading, isError: !data && one.isError, refetch: () => void one.refetch() }
}

export const useBotSearch = (q: string) => {
  const query = q.trim()
  const r = useQuery({ queryKey: [...BOTS, 'search', query], queryFn: () => searchBots(query), enabled: query !== '', placeholderData: keepPreviousData })
  return { data: r.data, isLoading: r.isLoading }
}

export const useCreateBot = () => {
  const qc = useQueryClient()
  const m = useMutation({ mutationFn: createBot, onSettled: () => qc.invalidateQueries({ queryKey: LIST }) })
  return { create: m.mutateAsync, isPending: m.isPending }
}


const snapshot = (qc: QueryClient): BotCacheSnapshot => ({
  list: qc.getQueryData<BotList>(LIST),
  details: qc.getQueriesData<BotProfile>({ queryKey: [...BOTS, 'detail'] }),
})

const restore = (qc: QueryClient, s: BotCacheSnapshot) => {
  qc.setQueryData(LIST, s.list)
  for (const [key, data] of s.details) qc.setQueryData(key, data)
}

const writeBot = (qc: QueryClient, id: BotId, update: (bot: Bot) => Bot | null) => {
  qc.setQueryData<BotList>(LIST, (prev) => prev && { ...prev, bots: prev.bots.flatMap((b) => (b.id === id ? (update(b) ?? []) : [b])) })
  qc.setQueriesData<BotProfile>({ queryKey: [...BOTS, 'detail'] }, (prev) => {
    const next = prev?.bot.id === id ? update(prev.bot) : null
    return prev && next ? { ...prev, bot: next } : prev
  })
}

const latestRevision = (qc: QueryClient, bot: Bot) =>
  listed(qc.getQueryData<BotList>(LIST), bot.id)?.revision ??
  qc.getQueriesData<BotProfile>({ queryKey: [...BOTS, 'detail'] }).find(([, data]) => data?.bot.id === bot.id)?.[1]?.bot.revision ??
  bot.revision


export const patchBotMutation = (qc: QueryClient, onError?: (error: unknown) => void) => ({
  scope: { id: 'bots:patch' },
  mutationFn: ({ bot, patch }: BotPatch) => updateBot(bot.id, { expectedRevision: latestRevision(qc, bot), ...patch }),
  onMutate: async ({ bot, patch }: BotPatch) => {
    await qc.cancelQueries({ queryKey: BOTS })
    const before = snapshot(qc)
    writeBot(qc, bot.id, (b) => {
      const muted = patch.notificationsMuted ?? b.muted
      return b.kind === 'push' ? { ...b, muted } : { ...b, muted, color: patch.color ?? b.color }
    })
    return before
  },
  onError: (error: unknown, _vars: BotPatch, before: BotCacheSnapshot | undefined) => {
    if (before) restore(qc, before)
    void qc.invalidateQueries({ queryKey: BOTS })
    onError?.(error)
  },
  onSuccess: (server: Bot) => writeBot(qc, server.id, () => server),
})

const usePatchBot = ({ onError }: BotMutationOptions) => useMutation(patchBotMutation(useQueryClient(), onError))

export const useSetBotColor = (options: BotMutationOptions = {}) => {
  const m = usePatchBot(options)
  return { setColor: async (bot: CompanyBot, color: BotColor) => void (await m.mutateAsync({ bot, patch: { color } })), isPending: m.isPending }
}

export const useSetBotMuted = (options: BotMutationOptions = {}) => {
  const m = usePatchBot(options)
  return (bot: Bot, muted: boolean) => m.mutate({ bot, patch: { notificationsMuted: muted } })
}

export const useDeleteBot = ({ onError }: BotMutationOptions = {}) => {
  const qc = useQueryClient()
  const m = useMutation({
    mutationFn: (bot: CompanyBot) => deleteBot(bot.id),
    onMutate: async (bot) => {
      await qc.cancelQueries({ queryKey: BOTS })
      const before = snapshot(qc)
      writeBot(qc, bot.id, () => null)
      return before
    },
    onError: (error, _bot, before) => {
      if (before) restore(qc, before)
      onError?.(error)
    },
    onSuccess: (_v, bot) => qc.removeQueries({ queryKey: detailKey(bot.id) }),
    onSettled: () => void qc.invalidateQueries({ queryKey: LIST }),
  })
  return async (bot: CompanyBot) => void (await m.mutateAsync(bot))
}

export const useRevokeAllowedSite = ({ onError }: BotMutationOptions = {}) => {
  const qc = useQueryClient()
  const m = useMutation({
    mutationFn: ({ bot, host }: RevokeSiteVars) => revokeAllowedSite(bot.id, host),
    onMutate: async ({ bot, host }) => {
      await qc.cancelQueries({ queryKey: BOTS })
      const before = snapshot(qc)
      qc.setQueriesData<BotProfile>({ queryKey: [...BOTS, 'detail'] }, (prev) =>
        prev?.bot.id === bot.id && prev.allowedSites ? { ...prev, allowedSites: prev.allowedSites.filter((s) => s.host !== host) } : prev,
      )
      return before
    },
    onError: (error, _vars, before) => {
      if (before) restore(qc, before)
      onError?.(error)
    },
  })
  return async (bot: Bot, host: string) => void (await m.mutateAsync({ bot, host }))
}

export const useMarkBotRead = () => {
  const qc = useQueryClient()
  const m = useMutation({
    mutationFn: (bot: Bot) => markBotRead(bot.id),
    onMutate: async (bot) => {
      await qc.cancelQueries({ queryKey: LIST })
      const before = snapshot(qc)
      writeBot(qc, bot.id, (b) => ({ ...b, unread: false }))
      return before
    },
    onError: (_error, _bot, before) => before && restore(qc, before),
  })
  return (bot: Bot) => m.mutate(bot)
}

const schedulesKey = (id: BotId | undefined) => [...BOTS, 'schedules', id] as const

export const useBotSchedules = (id: BotId | undefined) => {
  const q = useQuery({ queryKey: schedulesKey(id), queryFn: id ? () => fetchSchedules(id) : skipToken })
  return { data: q.data, isLoading: q.isLoading, isFetching: q.isFetching, isError: q.isError, refetch: () => void q.refetch() }
}

export const useCreateSchedule = (id: BotId) => {
  const qc = useQueryClient()
  const m = useMutation({
    mutationFn: (body: NewSchedule) => createSchedule(id, body),
    onSuccess: (made) => qc.setQueryData<BotSchedule[]>(schedulesKey(id), (prev) => [...(prev ?? []), made]),
  })
  return { create: m.mutateAsync, isPending: m.isPending }
}

const useScheduleEdit = <V extends ScheduleVars>(
  id: BotId,
  send: (vars: V) => Promise<unknown>,
  edit: (list: BotSchedule[], vars: V) => BotSchedule[],
) => {
  const qc = useQueryClient()
  const key = schedulesKey(id)
  return useMutation({
    mutationFn: send,
    onMutate: async (vars: V) => {
      await qc.cancelQueries({ queryKey: key })
      const before = qc.getQueryData<BotSchedule[]>(key)
      qc.setQueryData<BotSchedule[]>(key, (prev) => prev && edit(prev, vars))
      return before
    },
    onError: (_error, _vars, before) => qc.setQueryData(key, before),
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  }).mutateAsync
}

export const useToggleSchedule = (id: BotId) => {
  const toggle = useScheduleEdit(
    id,
    ({ scheduleId, enabled }: ScheduleToggleVars) => setScheduleEnabled(id, scheduleId, enabled),
    (list, { scheduleId, enabled }) => list.map((s) => (s.id === scheduleId ? { ...s, enabled } : s)),
  )
  return async (scheduleId: string, enabled: boolean) => void (await toggle({ scheduleId, enabled }))
}

export const useDeleteSchedule = (id: BotId) => {
  const remove = useScheduleEdit(
    id,
    ({ scheduleId }: ScheduleVars) => deleteSchedule(id, scheduleId),
    (list, { scheduleId }) => list.filter((s) => s.id !== scheduleId),
  )
  return async (scheduleId: string) => void (await remove({ scheduleId }))
}

export const usePostingSearch = (q: string) => {
  const r = useQuery({
    queryKey: [...BOTS, 'posting-search', q],
    queryFn: () => searchPostings(q, BOT_POSTING_SEARCH_LIMIT),
    select: toPostingRows,
    enabled: q !== '',
    retry: false,
    placeholderData: keepPreviousData,
  })
  return { rows: r.isError ? [] : (r.data ?? []), isFetching: r.isFetching }
}

export const useLinkCheck = (url: string | null) => {
  const r = useQuery({ queryKey: [...BOTS, 'link', url], queryFn: url ? () => checkLink(url) : skipToken, retry: false, staleTime: 0, gcTime: 0 })
  return { data: r.data, isError: r.isError }
}

export const usePostingPick = (id: string | undefined) => {
  const r = useQuery({ queryKey: [...BOTS, 'posting', id], queryFn: id ? () => fetchPosting(id) : skipToken, select: postingPickOf, retry: false, staleTime: 0 })
  return { data: r.data, settled: !id || r.isSuccess || r.isError }
}

const botForPostingQuery = (postingId: string) =>
  queryOptions({ queryKey: [...BOTS, 'for-posting', postingId], queryFn: () => findBotForPosting(postingId), staleTime: 0 })

export const useFindBotForPosting = () => {
  const qc = useQueryClient()
  return (postingId: string) => qc.fetchQuery(botForPostingQuery(postingId))
}
