import { useCallback, useMemo } from 'react'
import { queryOptions, skipToken, useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { ApiError } from '@push/api-client'
import { fetchProfileChange, undoProfileChange } from '@/features/my'
import { useSourceJobs } from '@/features/sources'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import { CHAT_CACHE_OPTIONS, HTTP_STATUS, PDF_MIME, QS_NEEDS, QS_OPTIONAL } from '../constants'
import type { ChatState, MutationCallbacks, SharedBytes, SharedFile, UploadedSource, ArtifactFile, DeliverCallbacks, FileBytesLoaders } from '../types'
import { emptyChat } from '../utils/reducer'
import { settledSources } from '../utils/quick-start-settle'
import { pdfName, sharedFileKind } from '../utils/share'
import {
  botChatApi,
  chatTransport,
  fetchArtifactBytes,
  fetchBillingStatus,
  fetchChatSources,
  fetchDocumentPdf,
  fetchHubProfileId,
  fetchMentionBookmarks,
  fetchMyProfile,
  fetchOlderTranscript,
  fetchProfilePdf,
  fetchSourceBytes,
  quickStartSources,
} from './fetchers'
import { accountFromBilling, chatDocFromSource, olderTurns, quickStartFrom } from './schemas'

const loadChatDocs = async () => (await fetchChatSources()).data.map(chatDocFromSource)

const loadAccount = async () => accountFromBilling(await fetchBillingStatus())

const loadQuickStart = async (key: string) => {
  const needs = QS_NEEDS[key] ?? []
  const got = await Promise.allSettled(needs.map((k) => quickStartSources[k]()))
  return quickStartFrom(key, settledSources(needs, got, QS_OPTIONAL.has(key)), new Date())
}

export const quickStartQuery = (key: string) =>
  queryOptions({ queryKey: [...QUERY_KEYS.chat.quickStart, key], queryFn: () => (chatTransport().quickStart ?? loadQuickStart)(key) })

export const useMyProfile = () => useQuery({ queryKey: QUERY_KEYS.me.profile, queryFn: fetchMyProfile })

export const useMentionBookmarks = () => useQuery({ queryKey: QUERY_KEYS.me.bookmarksMention, queryFn: fetchMentionBookmarks })

export const useChatDocs = (enabled = true) => useQuery({ queryKey: QUERY_KEYS.me.chatDocs, queryFn: () => (chatTransport().docs ?? loadChatDocs)(), enabled })

export const useHubProfileId = (enabled = true) => useQuery({ queryKey: QUERY_KEYS.me.hubProfileId, queryFn: fetchHubProfileId, enabled })

export const useChatAccount = (enabled: boolean) => useQuery({ queryKey: QUERY_KEYS.chat.account, queryFn: () => (chatTransport().account ?? loadAccount)(), enabled })

export const useQuickStart = (key: string) => useQuery(quickStartQuery(key))

const FILE_BYTES: FileBytesLoaders = {
  sourceId: async (f) => ({ name: f.name, bytes: await fetchSourceBytes(f.sourceId), mimeType: f.mimeType }),
  profile: async (f) => ({ name: pdfName(f.name), bytes: await fetchProfilePdf(f.photo), mimeType: PDF_MIME }),
  documentId: async (f) => {
    const pdf = await fetchDocumentPdf(f.documentId)
    return { name: pdfName(f.name ?? pdf.title), bytes: pdf.bytes, mimeType: PDF_MIME }
  },
}

const fileBytes = (f: SharedFile) => (FILE_BYTES[sharedFileKind(f)] as (f: SharedFile) => Promise<SharedBytes>)(f)

export const useShareBusy = () => {
  const qc = useQueryClient()
  return () => qc.isMutating({ mutationKey: QUERY_KEYS.chat.share }) > 0
}

export const useArtifactOpen = ({ onError, deliver }: DeliverCallbacks) =>
  useMutation({ mutationKey: QUERY_KEYS.chat.share, mutationFn: async ({ url, name }: ArtifactFile) => deliver({ name, bytes: await fetchArtifactBytes(url) }), onError })

export const useFileShare = ({ onError, deliver }: DeliverCallbacks) =>
  useMutation({ mutationKey: QUERY_KEYS.chat.share, mutationFn: async (f: SharedFile) => deliver(await fileBytes(f)), onError })

export const useProfileUndo = (changeId: string, { onError }: MutationCallbacks) => {
  const qc = useQueryClient()
  const key = [...QUERY_KEYS.me.profileChange, changeId]
  const change = useQuery({ queryKey: key, queryFn: () => fetchProfileChange(changeId), retry: false })
  const undo = useMutation({
    mutationFn: () => undoProfileChange(changeId),
    onSuccess: (profile) => {
      qc.setQueryData(QUERY_KEYS.me.profile, profile)
      void qc.invalidateQueries({ queryKey: key })
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === HTTP_STATUS.conflict) {
        void qc.invalidateQueries({ queryKey: key })
        return void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.profile })
      }
      onError?.(error)
    },
  })
  const gone = change.error instanceof ApiError && change.error.status === HTTP_STATUS.notFound && !undo.isSuccess
  return { gone, done: Boolean(change.data?.undone) || undo.isSuccess, pending: undo.isPending, undo: () => undo.mutate() }
}

export const useChatCache = () => {
  const qc = useQueryClient()
  const jobs = useSourceJobs()
  return useMemo(
    () => ({
      profileChanged: () => void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.profile }),
      accountChanged: () => void qc.invalidateQueries({ queryKey: QUERY_KEYS.chat.account }),
      sourceUploaded: (source: UploadedSource) => void jobs.remember(source).then(() => qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources })),
    }),
    [qc, jobs],
  )
}

export const useClearChat = () => useMutation({ mutationFn: (id: string) => botChatApi.clearChat(id) })

export const useRemoveBot = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => botChatApi.remove(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: QUERY_KEYS.bots.all }),
  })
}

export const useFindInChat = (botId: string, query: string) =>
  useQuery({ queryKey: [...QUERY_KEYS.chat.find, botId, query], queryFn: () => botChatApi.findInChat(botId, query), enabled: !!query, retry: false, gcTime: 0 })

export const olderTurnsQuery = (id: string, cursor: string) =>
  queryOptions({ queryKey: [...QUERY_KEYS.chat.transcript, id, cursor], queryFn: async () => olderTurns(await fetchOlderTranscript(id, cursor)), retry: false, staleTime: 0, gcTime: 0 })

export const useOlderTurns = () => {
  const qc = useQueryClient()
  return useCallback((id: string, cursor: string) => qc.fetchQuery(olderTurnsQuery(id, cursor)), [qc])
}

const chatKey = (id: string) => [...QUERY_KEYS.chat.live, id]

export const chatQuery = (id: string) => queryOptions<ChatState>({ queryKey: chatKey(id), queryFn: skipToken, ...CHAT_CACHE_OPTIONS })

export const useChat = <T>(id: string, select: (chat: ChatState) => T): T => {
  const data = useQuery({ ...chatQuery(id), select }).data
  return data === undefined ? select(emptyChat) : data
}

export const chatCache = (qc: QueryClient) => {
  qc.setQueryDefaults(QUERY_KEYS.chat.live, CHAT_CACHE_OPTIONS)
  return {
    get: (id: string) => qc.getQueryData<ChatState>(chatKey(id)),
    set: (id: string, chat: ChatState) => void qc.setQueryData<ChatState>(chatKey(id), chat),
    update: (id: string, change: (chat: ChatState | undefined) => ChatState | undefined) => void qc.setQueryData<ChatState>(chatKey(id), change),
    remove: (id: string) => void qc.resetQueries({ queryKey: chatKey(id), exact: true }),
    ids: () => qc.getQueriesData<ChatState>({ queryKey: QUERY_KEYS.chat.live }).flatMap(([key, chat]) => (chat ? [String(key.at(-1))] : [])),
    clear: () => void qc.resetQueries({ queryKey: QUERY_KEYS.chat.live }),
  }
}
