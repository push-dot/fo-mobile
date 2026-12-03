import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { CompanyVerification, MyPostsSort, Offer, Settings, UserMemory } from '@push/api-client'
import { devOverrides } from '@/shared/infrastructure'
import { sourcesQuery, useSourceJobs, useUploadSource } from '@/features/sources'
import { DAY } from '@/shared/utils'
import { CALENDAR_CONNECTED, NEXT_EVENT_DAYS } from '../constants'
import type { CancellableUpload, CompanyMailCode, DocRevision, MutationCallbacks, NewCalendarEvent, NewLink, OfferBox, OfferReplyCallbacks, PostsView, ProfilePatch, ResumeDraft } from '../types'
import { ingestEnabled, ingestState, nextEventFor } from '../utils'
import {
  acceptOffer,
  addLink,
  archiveSourceDocument,
  archiveDocument,
  archiveOffer,
  blockUser,
  clearMemories,
  convertDocumentProfile,
  createEvent,
  declineOffer,
  duplicateDocument,
  fetchAppliedApplications,
  fetchApplication,
  fetchArchivedOffers,
  fetchAuthMe,
  fetchBlocked,
  fetchBookmarkList,
  fetchCommentedPosts,
  fetchCompanyVerification,
  fetchDocument,
  fetchDocuments,
  fetchDocumentVersions,
  fetchEvents,
  fetchFollowers,
  fetchFollows,
  fetchGoogleCalendarStatus,
  fetchLinks,
  fetchMemories,
  fetchMyApplications,
  fetchMyBookmarks,
  fetchMyPosts,
  fetchMyProfile,
  fetchOffer,
  fetchOfferMessages,
  fetchOffers,
  fetchPosting,
  fetchProfileDraft,
  fetchSavedPosts,
  fetchSettings,
  fetchSource,
  fetchUnreadOffers,
  followProfile,
  ingestJobQuery,
  removeCompanyVerification,
  removeMemory,
  renameDocument,
  removeSource,
  renameSource,
  restoreSourceDocument,
  reportOffer,
  sendCompanyCode,
  sendOfferMessage,
  setCompanyBadge,
  setDocumentBaseProfile,
  unarchiveOffer,
  unbookmarkPosting,
  unblockUser,
  unfollowProfile,
  updateMemory,
  updateProfile,
  updateSettings,
  uploadAvatarImage,
  verifyCompanyMail,
} from './fetchers'
import { activeDocuments, eventBody, profileConvertBody, toResumeDraft } from './schemas'

export const unreadOffersQuery = queryOptions({ queryKey: QUERY_KEYS.me.unreadOffers, queryFn: fetchUnreadOffers })
export const myProfileQuery = queryOptions({ queryKey: QUERY_KEYS.me.profile, queryFn: fetchMyProfile })
export const settingsQuery = queryOptions({ queryKey: QUERY_KEYS.me.settings, queryFn: fetchSettings })

export const useUnreadOffers = () => useQuery({ ...unreadOffersQuery, select: (r) => r.data.filter((o) => !o.readAt).length })

export const useMyProfile = () => useQuery(myProfileQuery)

export const useCompanyVerification = () => useQuery({ queryKey: QUERY_KEYS.me.companyVerification, queryFn: fetchCompanyVerification })

export const useCompanyVerified = () => {
  const qc = useQueryClient()
  return (next: CompanyVerification | null) => {
    qc.setQueryData(QUERY_KEYS.me.companyVerification, next)
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.profile })
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.profiles })
  }
}

export const useSendCompanyCode = (callbacks: MutationCallbacks<unknown> = {}) =>
  useMutation({ mutationFn: (email: string) => sendCompanyCode(email), ...callbacks })

export const useVerifyCompanyMail = (callbacks: MutationCallbacks<CompanyVerification> = {}) => {
  const verified = useCompanyVerified()
  return useMutation({
    mutationFn: ({ email, code }: CompanyMailCode) => verifyCompanyMail(email, code),
    onSuccess: (next) => {
      verified(next)
      callbacks.onSuccess?.(next)
    },
    onError: callbacks.onError,
  })
}

export const useRemoveCompanyVerificationMutation = (callbacks: MutationCallbacks = {}) => {
  const verified = useCompanyVerified()
  return useMutation({
    mutationFn: removeCompanyVerification,
    onSuccess: (data) => {
      verified(null)
      callbacks.onSuccess?.(data)
    },
    onError: callbacks.onError,
  })
}

export const useCompanyBadgeMutation = (callbacks: MutationCallbacks = {}) => {
  const qc = useQueryClient()
  const verified = useCompanyVerified()
  return useMutation({
    mutationFn: setCompanyBadge,
    onSuccess: (next) => {
      verified(next)
      for (const key of [QUERY_KEYS.posts, QUERY_KEYS.post, QUERY_KEYS.comments]) void qc.invalidateQueries({ queryKey: key })
    },
    onError: callbacks.onError,
  })
}

export const useAuthMe = () => useQuery({ queryKey: QUERY_KEYS.auth.me, queryFn: fetchAuthMe })

export const useSources = () => useQuery(sourcesQuery)

export const useDocuments = () => useQuery({ queryKey: QUERY_KEYS.documents, queryFn: async () => activeDocuments(await fetchDocuments()) })

export const useDocument = (id: string) =>
  useQuery({ queryKey: QUERY_KEYS.my.document(id), queryFn: () => fetchDocument(id), enabled: !!id })

export const useDocumentVersions = (id: string) =>
  useQuery({
    queryKey: QUERY_KEYS.my.documentVersions(id),
    queryFn: () => fetchDocumentVersions(id),
    enabled: !!id,
  })

export const useConvertDocumentMutation = (onDone: (documentId: string, jobId?: string) => void, onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => convertDocumentProfile(id, profileConvertBody()),
    onSuccess: (data) => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.documents })
      if (data.documentId) onDone(data.documentId, data.jobId)
    },
    onError,
  })
}

export const useSetBaseProfileMutation = (onDone: () => void, onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => setDocumentBaseProfile(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.profile })
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.documents })
      onDone()
    },
    onError,
  })
}

const useDocumentWrite = <V, R>(write: (v: V) => Promise<R>) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: write,
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.documents }),
    onError: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.documents })
    },
  })
}

export const useRenameDocument = (doc: DocRevision | undefined) =>
  useDocumentWrite((title: string) => renameDocument(doc!.id, doc!.revision, title))

export const useArchiveDocument = (doc: DocRevision | undefined) =>
  useDocumentWrite(() => archiveDocument(doc!.id, doc!.revision))

export const useDuplicateDocument = () => useDocumentWrite(duplicateDocument)

export const useIngestJob = (jobId: string | undefined, enabled = true) =>
  useQuery({ ...ingestJobQuery(jobId), enabled: ingestEnabled(jobId, enabled) })

export const useIngestState = (jobId: string | undefined, live = true, sourceStatus?: string) =>
  ingestState(jobId, useIngestJob(jobId, live).data, sourceStatus)

export const useRetryIngest = (jobId: string | undefined) => {
  const qc = useQueryClient()
  return () => {
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.my.ingestJob(jobId) })
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources })
  }
}

export const useOffers = (box: OfferBox) => useQuery({ queryKey: QUERY_KEYS.my.offers(box), queryFn: () => fetchOffers(box) })

export const useArchivedOffers = (box: OfferBox) =>
  useQuery({ queryKey: QUERY_KEYS.my.archivedOffers(box), queryFn: () => fetchArchivedOffers(box) })

export const useSettingsQuery = (onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  const key = settingsQuery.queryKey
  const q = useQuery(settingsQuery)
  const m = useMutation({
    mutationFn: (patch: Partial<Settings>) => updateSettings(patch),
    onMutate: async (patch) => {
      await qc.cancelQueries({ queryKey: key })
      const prev = qc.getQueryData(key)
      if (prev) qc.setQueryData(key, { ...prev, ...patch })
      return prev
    },
    onError: (error, _p, prev) => {
      if (prev) qc.setQueryData(key, prev)
      onError?.(error)
    },
    onSuccess: (s) => qc.setQueryData(key, s),
  })
  return { s: q.data, set: m.mutate, isError: q.isError, refetch: q.refetch }
}

export const useBlocked = () => useQuery({ queryKey: QUERY_KEYS.me.blocks, queryFn: fetchBlocked, refetchOnMount: 'always' })

export const useUnblockMutation = (onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: unblockUser,
    onSettled: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: QUERY_KEYS.me.blocks }),
        qc.invalidateQueries({ queryKey: QUERY_KEYS.me.offers }),
        qc.invalidateQueries({ queryKey: QUERY_KEYS.chat.quickStart }),
      ]),
    onError,
  })
}

export const useMySettings = (enabled: boolean) => useQuery({ ...settingsQuery, enabled })

export const useUpdateSettingsMutation = (onError?: (error: unknown) => void, onSaved?: (s: Settings) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (patch: Partial<Settings>) => updateSettings(patch),
    onSuccess: (s) => {
      qc.setQueryData(settingsQuery.queryKey, s)
      onSaved?.(s)
    },
    onError,
  })
}

export const useMemories = (enabled = true) => useQuery({ queryKey: QUERY_KEYS.me.memories, queryFn: fetchMemories, enabled })

const useMemoriesMutation = <V,>(
  mutationFn: (v: V) => Promise<unknown>,
  next: (rows: UserMemory[], v: V) => UserMemory[],
  onError?: (error: unknown) => void,
) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn,
    onMutate: async (v: V) => {
      await qc.cancelQueries({ queryKey: QUERY_KEYS.me.memories })
      const prev = qc.getQueryData<UserMemory[]>(QUERY_KEYS.me.memories)
      if (prev) qc.setQueryData(QUERY_KEYS.me.memories, next(prev, v))
      return prev
    },
    onError: (error, _v, prev) => {
      if (prev) qc.setQueryData(QUERY_KEYS.me.memories, prev)
      onError?.(error)
    },
    onSettled: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.me.memories }),
  })
}

export const useUpdateMemoryMutation = (onError?: (error: unknown) => void) =>
  useMemoriesMutation(updateMemory, (rows, { id, text }) => rows.map((m) => (m.id === id ? { ...m, text } : m)), onError)

export const useRemoveMemoryMutation = (onError?: (error: unknown) => void) =>
  useMemoriesMutation(removeMemory, (rows, id) => rows.filter((m) => m.id !== id), onError)

export const useClearMemoriesMutation = (onError?: (error: unknown) => void) => useMemoriesMutation<void>(clearMemories, () => [], onError)

export const useBookmarkList = (enabled: boolean) => useQuery({ queryKey: QUERY_KEYS.me.bookmarksChat, queryFn: fetchBookmarkList, enabled })

export const useMyLinks = (enabled: boolean) => useQuery({ queryKey: QUERY_KEYS.me.links, queryFn: fetchLinks, enabled })

export const useAddLinkMutation = (onAdded: () => void, onError?: (error: unknown) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: NewLink) => addLink(body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.links })
      onAdded()
    },
    onError,
  })
}

export const useMyApplications = () => useQuery({ queryKey: QUERY_KEYS.my.applications, queryFn: fetchMyApplications })

export const useMyApplication = (id: string) =>
  useQuery({ queryKey: QUERY_KEYS.my.applications, queryFn: fetchMyApplications, select: (r) => r.data.find((a) => a.id === id) })

export const useApplication = (id: string) => useQuery({ queryKey: QUERY_KEYS.my.application(id), queryFn: () => fetchApplication(id) })

export const useAppliedApplications = () =>
  useQuery({ queryKey: QUERY_KEYS.my.appliedApplications, queryFn: fetchAppliedApplications })

export const useMyBookmarks = () => {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: QUERY_KEYS.me.bookmarksMine, queryFn: fetchMyBookmarks })
  const unbookmark = useMutation({
    mutationFn: unbookmarkPosting,
    onSettled: () => Promise.all([qc.invalidateQueries({ queryKey: QUERY_KEYS.me.bookmarks }), qc.invalidateQueries({ queryKey: QUERY_KEYS.calendar })]),
  })
  return { query, unbookmark }
}

export const useFollowToggle = (userId: string, setFollowing: (next: boolean) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (next: boolean) => (next ? followProfile(userId) : unfollowProfile(userId)),
    onMutate: (next) => setFollowing(next),
    onError: (_e, next) => setFollowing(!next),
    onSettled: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.me.follows }),
  })
}

export const useMyFollows = (enabled = true) => useQuery({ queryKey: QUERY_KEYS.me.follows, queryFn: fetchFollows, enabled })

export const useMyFollowers = (enabled = true) => useQuery({ queryKey: QUERY_KEYS.me.followers, queryFn: fetchFollowers, enabled })

const POSTS_LISTS = {
  mine: { key: QUERY_KEYS.my.posts, fetch: fetchMyPosts },
  commented: { key: QUERY_KEYS.my.commentedPosts, fetch: fetchCommentedPosts },
  saved: { key: QUERY_KEYS.me.savedPosts, fetch: fetchSavedPosts },
} as const

export const usePostsList = (view: PostsView, sort: MyPostsSort) =>
  useQuery({ queryKey: [...POSTS_LISTS[view].key, sort], queryFn: () => POSTS_LISTS[view].fetch(sort) })

export const calendarEventsQuery = (from: string, to: string) =>
  queryOptions({ queryKey: QUERY_KEYS.my.calendarRange(from, to), queryFn: () => fetchEvents(from, to) })

export const useCalendarEvents = (from: string, to: string) => useQuery(calendarEventsQuery(from, to))

export const useGoogleConnected = () =>
  useQuery({ queryKey: QUERY_KEYS.googleCalendar, queryFn: () => fetchGoogleCalendarStatus().then((status) => status === CALENDAR_CONNECTED, () => false) })

export const useNextEvent = (applicationId: string) =>
  useQuery({
    queryKey: QUERY_KEYS.my.nextEvent(applicationId),
    queryFn: async () => {
      const now = Date.now()
      const r = await fetchEvents(new Date(now).toISOString(), new Date(now + NEXT_EVENT_DAYS * DAY).toISOString())
      return nextEventFor(r.data, applicationId)
    },
  })

export const useAddCalendarEvent = (onAdded: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: NewCalendarEvent) => createEvent(eventBody(body, Intl.DateTimeFormat().resolvedOptions().timeZone)),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.calendar })
      onAdded()
    },
  })
}

export const useSource = (id: string) => useQuery({ queryKey: QUERY_KEYS.my.source(id), queryFn: () => fetchSource(id), enabled: !!id })

export const useRenameSource = (id: string | undefined) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (fileName: string) => renameSource(id!, fileName),
    onSettled: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources }),
  })
}

export const useResumeDraft = (id: string) =>
  useQuery({
    queryKey: QUERY_KEYS.my.resumeDraft(id),
    queryFn: async () => {
      const mocked = devOverrides().resumeDraft(id)
      return mocked ? ((await mocked) as ResumeDraft) : toResumeDraft(await fetchProfileDraft(id))
    },
  })

export const useSaveProfileMutation = (callbacks: MutationCallbacks = {}) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (patch: ProfilePatch) => updateProfile(patch),
    onSuccess: (p) => {
      qc.setQueryData(QUERY_KEYS.me.profile, p)
      callbacks.onSuccess?.(p)
    },
    onError: callbacks.onError,
  })
}

export const useUploadAvatar = () => useMutation({ mutationFn: uploadAvatarImage })

export const useOffer = (id: string) => {
  const qc = useQueryClient()
  return useQuery({
    queryKey: QUERY_KEYS.my.offer(id),
    queryFn: async () => {
      const o = await fetchOffer(id)
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.offers })
      return o
    },
  })
}

export const useOfferDecisionMutations = (
  id: string,
  reply: string,
  on: OfferReplyCallbacks,
) => {
  const qc = useQueryClient()
  const done = (next: Offer) => {
    qc.setQueryData(QUERY_KEYS.my.offer(id), next)
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.offers })
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.my.offerMessages(id) })
  }
  const accept = useMutation({
    mutationFn: () => acceptOffer(id, reply.trim() || undefined),
    onSuccess: (next) => {
      on.accepted()
      done(next)
    },
    onError: on.acceptFailed,
  })
  const decline = useMutation({
    mutationFn: () => declineOffer(id),
    onSuccess: done,
    onError: on.declineFailed,
  })
  return { accept, decline }
}

export const useOfferActions = (offerId: string | undefined) => {
  const qc = useQueryClient()
  const refresh = () =>
    Promise.all([
      qc.invalidateQueries({ queryKey: QUERY_KEYS.me.offers }),
      qc.invalidateQueries({ queryKey: QUERY_KEYS.my.offer(offerId ?? '') }),
      qc.invalidateQueries({ queryKey: QUERY_KEYS.me.blocks }),
      qc.invalidateQueries({ queryKey: QUERY_KEYS.chat.quickStart }),
    ])
  return { archive: archiveOffer, unarchive: unarchiveOffer, report: reportOffer, block: blockUser, refresh }
}

export const usePostingDetail = (postingId: string | undefined) =>
  useQuery({
    queryKey: QUERY_KEYS.my.postingDetail(postingId),
    queryFn: () => fetchPosting(postingId!),
    enabled: !!postingId,
  })

export const useOfferMessages = (offerId: string) => {
  const qc = useQueryClient()
  const key = QUERY_KEYS.my.offerMessages(offerId)
  const query = useQuery({ queryKey: key, queryFn: () => fetchOfferMessages(offerId) })
  const send = useMutation({
    mutationFn: (body: string) => sendOfferMessage(offerId, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  })
  return { data: query.data, send }
}

export const useUploadSourceFile = () => {
  const qc = useQueryClient()
  const upload = useUploadSource()
  const jobs = useSourceJobs()
  return useMutation({
    mutationFn: async ({ file, isCancelled }: CancellableUpload) => {
      const s = await upload.mutateAsync(file)
      if (!isCancelled()) return true
      await removeSource(s.id).then(() => jobs.forget(s.id), () => undefined)
      return false
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources })
    },
  })
}

export const useRefreshSources = () => {
  const qc = useQueryClient()
  return () => {
    void qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources })
  }
}

export const useSourceFileActions = () => {
  const qc = useQueryClient()
  const jobs = useSourceJobs()
  const refresh = (push: boolean) => {
    if (push) void qc.invalidateQueries({ queryKey: QUERY_KEYS.documents })
    return qc.invalidateQueries({ queryKey: QUERY_KEYS.me.sources })
  }
  return {
    remove: async (id: string, push: boolean) => {
      await (push ? archiveSourceDocument(id) : removeSource(id).then(() => jobs.forget(id)))
      await refresh(push)
    },
    restore: async (id: string) => {
      await restoreSourceDocument(id)
      await refresh(true)
    },
  }
}

export const usePrefetchMyTab = () => {
  const qc = useQueryClient()
  return () => {
    void qc.prefetchQuery(myProfileQuery)
    void qc.prefetchQuery(unreadOffersQuery)
  }
}
