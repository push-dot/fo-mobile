import { atDocumentRevision, jobQuery, type DataEnvelope, type ListEnvelope, type MyPostsSort, type Posting } from '@push/api-client'
import { api, http } from '@/shared/infrastructure'
import { sourcesApi } from '@/features/sources'
import { AVATAR_FILE_NAME, AVATAR_FORM_FIELD, AVATAR_MIME, FIRST_PAGE, LIST_LIMIT, LONG_LIST_LIMIT } from '../constants'
import type { ApplicationDetail, OfferBox, AvatarFile, CalendarEvent, CalendarStatus, DocumentIdResult, DocVersion, HubDocument, MemoryEdit, MySource, ProfileConversion } from '../types'
import { copyBody, copyVersionBody } from './schemas'

const c = http

export const renameSource = (id: string, fileName: string) => c.patch<DataEnvelope<MySource>>(`sources/${id}`, { body: { fileName } })

export const removeSource = sourcesApi.remove

export const archiveSourceDocument = (id: string) => atDocumentRevision(api.documents, id, (revision) => api.documents.archive(id, revision))

export const restoreSourceDocument = (id: string) => atDocumentRevision(api.documents, id, (revision) => api.documents.restore(id, revision))

export const fetchProfileDraft = (sourceId: string) => api.sources.profileDraft(sourceId)

export const fetchGoogleCalendarStatus = async () => (await c.get<DataEnvelope<CalendarStatus>>('integrations/google')).data.calendarStatus

export const createEvent = async (body: object) => (await c.post<DataEnvelope<CalendarEvent>>('calendar/events', { body })).data

export const ingestJobQuery = (jobId: string | undefined) => jobQuery(api.jobs, jobId)

export const fetchUnreadOffers = () => api.me.offers('received', { limit: LIST_LIMIT })

export const fetchOffers = (box: OfferBox) => api.me.offers(box, { limit: LIST_LIMIT })

export const fetchArchivedOffers = (box: OfferBox) => api.me.offers(box, { limit: LIST_LIMIT, archived: 1 })

export const fetchMyProfile = api.me.profile

export const fetchAuthMe = api.auth.me

export const fetchSettings = api.me.settings

export const updateSettings = api.me.updateSettings

export const fetchMemories = () => api.me.memories()

export const updateMemory = ({ id, text }: MemoryEdit) => api.me.updateMemory(id, text)

export const removeMemory = (id: string) => api.me.removeMemory(id)

export const clearMemories = () => api.me.clearMemories()

export const fetchBookmarkList = () => api.me.bookmarks({ limit: LONG_LIST_LIMIT })

export const fetchLinks = () => api.me.links(undefined, { limit: LONG_LIST_LIMIT })

export const addLink = api.me.addLink

export const fetchMyApplications = () => api.applications.list(FIRST_PAGE)

export const fetchAppliedApplications = () => api.applications.list({ ...FIRST_PAGE, applied: true })

export const fetchApplication = async (id: string) => (await c.get<DataEnvelope<ApplicationDetail>>(`applications/${id}`)).data

export const fetchMyBookmarks = () => api.me.bookmarks(FIRST_PAGE)

export const unbookmarkPosting = (p: Posting) => api.postings.unbookmark(p.id)

export const followProfile = (id: string) => api.profiles.follow(id)

export const unfollowProfile = (id: string) => api.profiles.unfollow(id)

export const fetchFollows = () => api.me.follows(FIRST_PAGE)

export const fetchFollowers = () => api.me.followers(FIRST_PAGE)

export const fetchMyPosts = (sort: MyPostsSort = 'latest') => api.me.posts({ ...FIRST_PAGE, sort })

export const fetchCommentedPosts = (sort: MyPostsSort = 'latest') => api.me.commentedPosts({ ...FIRST_PAGE, sort })

export const fetchSavedPosts = (sort: MyPostsSort = 'latest') => api.me.savedPosts({ ...FIRST_PAGE, sort })

export const fetchSource = (id: string) => api.sources.get(id)

export const updateProfile = api.me.updateProfile

export const fetchProfileChange = api.me.profileChange

export const undoProfileChange = api.me.undoProfileChange

export const fetchOffer = (id: string) => api.me.offer(id)

export const acceptOffer = (id: string, reply: string | undefined) => api.me.acceptOffer(id, reply)

export const declineOffer = (id: string) => api.me.declineOffer(id)

export const archiveOffer = (id: string) => api.me.archiveOffer(id)

export const unarchiveOffer = (id: string) => api.me.unarchiveOffer(id)

export const reportOffer = (id: string, reason?: string) => api.me.reportOffer(id, reason)

export const blockUser = (userId: string) => api.me.blockUser(userId)

export const fetchBlocked = () => api.me.blocks({ limit: LONG_LIST_LIMIT })

export const unblockUser = (userId: string) => api.me.unblockUser(userId)

export const fetchPosting = (id: string) => api.postings.get(id)

export const fetchEvents = (from: string, to: string) =>
  c.get<ListEnvelope<CalendarEvent>>('calendar/events', { query: { from, to, limit: LONG_LIST_LIMIT } })

export const fetchOfferMessages = (offerId: string) => api.me.offerMessages(offerId, { limit: LONG_LIST_LIMIT })

export const sendOfferMessage = (offerId: string, body: string) => api.me.sendOfferMessage(offerId, body)

export const fetchDocuments = () => c.get<ListEnvelope<HubDocument>>('documents', { query: { limit: LIST_LIMIT } })

export const fetchDocument = (id: string) => c.get<DataEnvelope<HubDocument>>(`documents/${id}`)

export const renameDocument = (id: string, expectedRevision: number, title: string) =>
  atDocumentRevision(api.documents, id, (revision) => api.documents.rename(id, revision, title), expectedRevision)

export const archiveDocument = (id: string, expectedRevision: number) =>
  atDocumentRevision(api.documents, id, (revision) => api.documents.archive(id, revision), expectedRevision)

export const fetchDocumentVersions = (id: string) =>
  c.get<ListEnvelope<DocVersion>>(`documents/${id}/versions`, { query: { limit: 1 } })

export const createDocument = async (body: object) => (await c.post<DataEnvelope<HubDocument>>('documents', { body })).data

export const createDocumentVersion = (id: string, body: object) => c.post(`documents/${id}/versions`, { body })

export const convertDocumentProfile = async (id: string, body: object) =>
  (await c.post<DataEnvelope<ProfileConversion>>(`documents/${id}/profile`, { body })).data

export const setDocumentBaseProfile = async (id: string) =>
  (await c.post<DataEnvelope<DocumentIdResult>>(`documents/${id}/base-profile`, { body: {} })).data

export const uploadAvatarImage = async (file: AvatarFile) => {
  const form = new FormData()
  form.append(AVATAR_FORM_FIELD, {
    uri: file.uri,
    name: file.fileName ?? AVATAR_FILE_NAME,
    type: file.mimeType ?? AVATAR_MIME,
  } as unknown as Blob)
  return api.uploads.image(form)
}

export const fetchCompanyVerification = () => api.me.companyVerification()

export const sendCompanyCode = (email: string) => api.me.sendCompanyVerificationEmail(email)

export const verifyCompanyMail = (email: string, code: string) => api.me.verifyCompany(email, code)

export const removeCompanyVerification = () => api.me.removeCompanyVerification()

export const setCompanyBadge = (showBadge: boolean) => api.me.setCompanyBadge(showBadge)

export const duplicateDocument = async (id: string) => {
  const source = (await fetchDocument(id)).data
  const version = (await fetchDocumentVersions(id)).data[0]
  const made = await createDocument(copyBody(source))
  if (!version?.content) return made
  try {
    await createDocumentVersion(made.id, copyVersionBody(made.revision, version))
  } catch (error) {
    await archiveDocument(made.id, made.revision).catch(() => undefined)
    throw error
  }
  return made
}

