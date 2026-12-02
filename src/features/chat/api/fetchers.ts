import { api, botApi, devOverrides, http, API_BASE_URL } from '@/shared/infrastructure'
import { lazyIterable } from '@/shared/infrastructure/lazy-iterable'
import { sourcesApi } from '@/features/sources'
import {
  DEFAULT_DOC,
  DOWNLOAD_ERRORS,
  HTTPS_PROTOCOL,
  HUB_PROFILE_KIND,
  LEADING_SLASHES,
  MENTION_BOOKMARK_LIMIT,
  PUSH_ADDRESS,
  QUICK_START_SOURCE_QUERY,
  TRAILING_SLASHES,
  URL_SCHEME_PATTERN,
} from '../constants'
import type { ChatEvent, ChatTransport, SeqMark, StreamEnd, ChatBotsApi, FollowRun, QuickStartSourceLoaders, ResolveRun, ResolveState, RunEventsOf, SendRun } from '../types'
import { fromStream, remember, toAnswerBody, toSendBody } from './schemas'

const c = http

export const quickStartSources: QuickStartSourceLoaders = {
  bookmarks: async () => (await api.me.bookmarks(QUICK_START_SOURCE_QUERY)).data,
  applications: async () => (await api.applications.list(QUICK_START_SOURCE_QUERY)).data,
  offers: async () => (await api.me.offers('received', QUICK_START_SOURCE_QUERY)).data,
  follows: async () => (await api.me.follows(QUICK_START_SOURCE_QUERY)).data,
  recent: async () => (await api.me.postingViews(QUICK_START_SOURCE_QUERY)).data,
  recommended: async () => (await api.profiles.list({ explore: 'recommended', ...QUICK_START_SOURCE_QUERY })).data,
  profile: () => api.me.profile(),
  doc: async () => DEFAULT_DOC,
}

export const fetchHubProfileId = async () => (await api.documents.list({ kind: HUB_PROFILE_KIND, limit: 1 })).data[0]?.id

export const fetchChatSources = () => sourcesApi.list()

export const fetchBillingStatus = () => api.billing.status()

export const fetchMyProfile = () => api.me.profile()

export const fetchMentionBookmarks = () => api.me.bookmarks({ limit: MENTION_BOOKMARK_LIMIT })

const bytesOf = async (res: Promise<Response>) => new Uint8Array(await (await res).arrayBuffer())

const artifactResponse = async (downloadUrl: string): Promise<Response> => {
  const base = new URL(API_BASE_URL)
  const basePath = base.pathname.replace(TRAILING_SLASHES, '')
  const url = new URL(URL_SCHEME_PATTERN.test(downloadUrl) ? downloadUrl : downloadUrl.replace(LEADING_SLASHES, ''), `${base.origin}${basePath}/`)
  if (url.origin === base.origin && url.pathname.startsWith(`${basePath}/`)) {
    return c.raw('GET', url.pathname.slice(basePath.length), { query: Object.fromEntries(url.searchParams) })
  }
  if (url.protocol !== HTTPS_PROTOCOL) throw new Error(DOWNLOAD_ERRORS.unsupported)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${DOWNLOAD_ERRORS.failed} ${res.status}`)
  return res
}

export const fetchArtifactBytes = (downloadUrl: string) => bytesOf(artifactResponse(downloadUrl))

export const fetchSourceBytes = (id: string) => bytesOf(api.sources.content(id))

export const fetchProfilePdf = (photo = false) => bytesOf(api.me.profilePdf(photo))

export const fetchDocumentPdf = async (id: string) => {
  if (!id) throw new Error(DOWNLOAD_ERRORS.noDocument)
  const doc = await api.documents.get(id)
  const version = doc.finalizedVersionId ?? doc.latestVersionId
  if (!version) throw new Error(`${DOWNLOAD_ERRORS.document} ${id} ${DOWNLOAD_ERRORS.noVersion}`)
  return { title: doc.title, bytes: await bytesOf(api.documents.exportFile(id, version)) }
}

export const botChatApi = {
  send: (...args: Parameters<ChatBotsApi['send']>) => botApi.bots.send(...args),
  follow: (...args: Parameters<ChatBotsApi['follow']>) => botApi.bots.follow(...args),
  answer: (...args: Parameters<ChatBotsApi['answer']>) => botApi.bots.answer(...args),
  cancel: (...args: Parameters<ChatBotsApi['cancel']>) => botApi.bots.cancel(...args),
  transcript: (...args: Parameters<ChatBotsApi['transcript']>) => botApi.bots.transcript(...args),
  get: (...args: Parameters<ChatBotsApi['get']>) => botApi.bots.get(...args),
  clearChat: (...args: Parameters<ChatBotsApi['clearChat']>) => botApi.bots.clearChat(...args),
  remove: (...args: Parameters<ChatBotsApi['remove']>) => botApi.bots.remove(...args),
  findInChat: (...args: Parameters<ChatBotsApi['findInChat']>) => botApi.bots.findInChat(...args),
}

export const fetchBotId = async (address: string) => (address === PUSH_ADDRESS ? (await botChatApi.get(address)).id : address)

export const fetchTranscript = (id: string) => botChatApi.transcript(id)

export const fetchOlderTranscript = (id: string, cursor: string) => botChatApi.transcript(id, { cursor })

const followFrom = (id: string, after: number | undefined, signal: AbortSignal, seen: SeqMark) => remember(botChatApi.follow(id, after, signal), seen)

const followEvents = (run: Pick<FollowRun, 'conversationId' | 'after' | 'piece'>, signal: AbortSignal, end: StreamEnd, seen: SeqMark) =>
  fromStream(followFrom(run.conversationId, run.after, signal, seen), (after) => followFrom(run.conversationId, after, signal, seen), end, run.piece, Date.now)

const sendEvents = (run: SendRun, signal: AbortSignal, end: StreamEnd, seen: SeqMark, onSend: () => void) => {
  const body = toSendBody(run)
  onSend()
  return fromStream(remember(botChatApi.send(run.conversationId, body, signal), seen), (after) => followFrom(run.conversationId, after, signal, seen), end, undefined, Date.now)
}

const resolveEvents = (run: ResolveRun, signal: AbortSignal, end: StreamEnd, seen: SeqMark): AsyncIterable<ChatEvent> =>
  lazyIterable<ChatEvent>(() => {
    const st: ResolveState = { asked: false }
    return {
      step: async (emit) => {
        if (st.failure) throw st.failure.err
        if (st.follow) {
          const next = await st.follow.next()
          if (next.done) return false
          emit(next.value)
          return true
        }
        if (st.asked) return false
        st.asked = true
        try {
          if (!(await botChatApi.answer(run.conversationId, run.resolve.approvalId, toAnswerBody(run.resolve))).resumed) return false
        } catch (err) {
          emit({ type: 'reopen', surfaceId: run.resolve.approvalId })
          st.failure = { err }
          return true
        }
        st.follow = followEvents({ conversationId: run.conversationId }, signal, end, seen)[Symbol.asyncIterator]()
        return true
      },
      close: () => st.follow?.return?.(),
    }
  })

const RUN_EVENTS: RunEventsOf = {
  send: sendEvents,
  follow: followEvents,
  resolve: resolveEvents,
}

const httpTransport: ChatTransport = {
  upload: (file) => sourcesApi.upload(file),
  events: (run, signal, end, seen, onSend) => (RUN_EVENTS[run.kind] as RunEventsOf['send'])(run as SendRun, signal, end, seen, onSend),
  cancel: (id) => botChatApi.cancel(id),
  followsLive: true,
  stopAborts: false,
}

export const chatTransport = (): ChatTransport => ({ ...httpTransport, ...(devOverrides().chatTransport() as Partial<ChatTransport> | undefined) })
