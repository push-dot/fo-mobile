import type { HubDocument } from '@/features/my'
import { removeChatDoc } from './chat-docs'
import { ME_DOCUMENTS_COPY, ME_PROFILE_COPY } from './constants'
import { MOCK_USER_ID, mock, page, pdfResponse } from './server'
import { on } from './me-base'
import { patchProfile } from './me-profile'
import { mySources } from './me-sources'
import type { MockDocumentsState } from './types'

const pushDoc = (id: string, applicationId: string, title: string, updatedAt: string): HubDocument => ({
  id,
  revision: 1,
  applicationId,
  title,
  kind: 'HUB_PROFILE',
  status: 'DRAFT',
  latestVersionId: 'v1',
  updatedAt,
})
const state: MockDocumentsState = {
  documents: [
    pushDoc('d1', 'a6', ME_DOCUMENTS_COPY.titles.d1, on(10, 15)),
    pushDoc('d2', 'a7', ME_DOCUMENTS_COPY.titles.d2, on(10, 2)),
    pushDoc('d3', 'a8', ME_DOCUMENTS_COPY.titles.d3, on(10, 20)),
    pushDoc('d4', 'a9', ME_DOCUMENTS_COPY.titles.d4, on(9, 24)),
    pushDoc('d5', 'a10', ME_DOCUMENTS_COPY.titles.d5, on(9, 11)),
  ],
}

const agentDoc: HubDocument = { ...pushDoc('src-upload', '', ME_DOCUMENTS_COPY.titles.agent, on(10, 20)), applicationId: null }
const draftDoc: HubDocument = { ...pushDoc('d-draft', '', ME_DOCUMENTS_COPY.titles.draft, on(10, 21)), applicationId: null, kind: 'TAILORED' }
const chatAiDoc: HubDocument = { ...pushDoc('d4', '', ME_DOCUMENTS_COPY.titles.chatAi, on(10, 22)), applicationId: null, kind: 'TAILORED' }
const appliedDoc: HubDocument = pushDoc('d-a1', 'a1', ME_DOCUMENTS_COPY.titles.applied, on(10, 14))
const findDoc = (id?: string) => [...state.documents, agentDoc, draftDoc, chatAiDoc, appliedDoc].find((d) => d.id === id)
const exportable = (d: HubDocument | undefined, versionId?: string) => d?.kind === 'HUB_PROFILE' && d.latestVersionId === versionId

mock('GET', 'documents', ({ query }) => page(state.documents, query))
mock('GET', 'documents/:id', ({ params }) => {
  const doc = findDoc(params.id)
  return doc
    ? { data: doc }
    : { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_DOCUMENTS_COPY.notFound } } }
})
mock('GET', 'documents/:id/versions/:versionId/export', ({ params }) =>
  exportable(findDoc(params.id), params.versionId)
    ? pdfResponse()
    : { status: 422, body: { error: { code: 'DOCUMENT_NOT_FINALIZED', message: 'only the finalized version can be exported' } } },
)
const docFail = (status: number, code: string, message: string, details?: Record<string, unknown>) => ({
  status,
  body: { error: { code, message, ...(details ? { details } : {}) } },
})
const docInvalid = (field?: string) => docFail(400, 'VALIDATION_ERROR', field ? `${field} is invalid` : 'invalid request body', field ? { field } : undefined)
const docTarget = (id: string | undefined, expected: unknown) => {
  const doc = findDoc(id)
  if (!doc) return { fail: docFail(404, 'NOT_FOUND', 'resource not found') }
  if (doc.revision !== expected) return { fail: docFail(409, 'REVISION_CONFLICT', 'resource was modified', { currentRevision: doc.revision }) }
  return { doc }
}
mock('PATCH', 'documents/:id', ({ params, body }) => {
  const b = body as Record<string, unknown> | undefined
  if (!b || typeof b !== 'object' || Object.keys(b).some((k) => !['expectedRevision', 'title', 'template', 'language'].includes(k))) return docInvalid()
  if (!Number.isInteger(b.expectedRevision)) return docInvalid('expectedRevision')
  if (b.title != null && typeof b.title !== 'string') return docInvalid('title')
  const doc = findDoc(params.id)
  if (doc?.status === 'ARCHIVED') return docFail(409, 'INVALID_TRANSITION', 'document is archived')
  const { fail } = docTarget(params.id, b.expectedRevision)
  if (fail) return fail
  if (typeof b.title === 'string') {
    const length = Array.from(b.title).length
    if (length < 1 || length > 300) return docFail(400, 'VALIDATION_ERROR', 'title must be 1-300 characters', { field: 'title' })
    doc!.title = b.title
  }
  Object.assign(doc!, { revision: doc!.revision + 1, updatedAt: new Date().toISOString() })
  return { data: doc }
})
mock('POST', 'documents', ({ body }) => {
  const b = (body ?? {}) as Record<string, unknown>
  if (typeof b.applicationId !== 'string' || typeof b.title !== 'string' || !b.title) return docInvalid('title')
  const doc: HubDocument = { ...pushDoc(`d-copy-${state.documents.length + 1}`, b.applicationId, b.title, new Date().toISOString()), latestVersionId: null }
  state.documents = [doc, ...state.documents]
  return { status: 201, body: { data: doc } }
})
mock('POST', 'documents/:id/versions', ({ params, body }) => {
  const b = body as Record<string, unknown> | undefined
  if (!b || !Number.isInteger(b.expectedRevision) || b.content == null) return docInvalid()
  const { doc, fail } = docTarget(params.id, b.expectedRevision)
  if (fail) return fail
  Object.assign(doc, { revision: doc.revision + 1, latestVersionId: 'v1', updatedAt: new Date().toISOString() })
  return { status: 201, body: { data: { id: 'v1', blocks: b.blocks ?? [], content: b.content } } }
})
mock('POST', 'documents/:id/archive', ({ params, body }) => {
  const b = body as Record<string, unknown> | undefined
  if (!b || typeof b !== 'object' || Object.keys(b).some((k) => k !== 'expectedRevision') || !Number.isInteger(b.expectedRevision)) return docInvalid()
  const { doc, fail } = docTarget(params.id, b.expectedRevision)
  if (fail) return fail
  if (doc.status !== 'ARCHIVED') Object.assign(doc, { revision: doc.revision + 1, status: 'ARCHIVED', updatedAt: new Date().toISOString() })
  removeChatDoc(doc.id)
  return { data: doc }
})
const docText = (type: 'heading' | 'paragraph', text: string) => ({ type, content: [{ type: 'text', text }] })
const hubContent = {
  type: 'doc',
  content: [
    docText('heading', ME_DOCUMENTS_COPY.heading.headline),
    docText('paragraph', ME_DOCUMENTS_COPY.hub.headline),
    docText('heading', ME_DOCUMENTS_COPY.heading.intro),
    docText('paragraph', ME_DOCUMENTS_COPY.hub.intro),
    docText('heading', ME_DOCUMENTS_COPY.heading.careers),
    docText('paragraph', ME_DOCUMENTS_COPY.hub.moa),
    docText('paragraph', ME_DOCUMENTS_COPY.hub.haru),
    docText('heading', ME_DOCUMENTS_COPY.heading.skills),
    docText('paragraph', 'Kotlin, Spring Boot, Kafka, MySQL, Redis'),
  ],
}
const profileContent = {
  type: 'doc',
  content: [
    docText('heading', ME_DOCUMENTS_COPY.heading.headline),
    docText('paragraph', ME_PROFILE_COPY.headline),
    docText('heading', ME_DOCUMENTS_COPY.heading.intro),
    docText('paragraph', ME_PROFILE_COPY.intro),
    docText('heading', ME_DOCUMENTS_COPY.heading.careers),
    docText('paragraph', ME_DOCUMENTS_COPY.profile.moa),
    docText('paragraph', ME_DOCUMENTS_COPY.hub.haru),
    docText('heading', ME_DOCUMENTS_COPY.heading.skills),
    docText('paragraph', 'Kotlin, Spring Boot, JPA, MySQL, Kafka'),
  ],
}
mock('GET', 'documents/:id/versions', ({ params }) => {
  const doc = state.documents.find((d) => d.id === params.id)
  return {
    data: doc
      ? [
          {
            id: 'v1',
            blocks: [{ id: 'b1', text: ME_DOCUMENTS_COPY.block }],
            content: doc.applicationId ? hubContent : profileContent,
          },
        ]
      : [],
    page: { nextCursor: null, hasMore: false },
  }
})
mock('POST', 'documents/:id/base-profile', ({ params }) => {
  const doc = state.documents.find((d) => d.id === params.id)
  if (!doc) return { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_DOCUMENTS_COPY.notFound } } }
  patchProfile({ headline: doc.title.slice(0, 120), updatedAt: new Date().toISOString() })
  return { data: { documentId: doc.id, profileUserId: MOCK_USER_ID } }
})
mock('POST', 'documents/:id/profile', ({ params, body }) => {
  if (body && typeof body === 'object' && 'target' in body) {
    return { status: 400, body: { error: { code: 'FIELD', message: 'target is not sent' } } }
  }
  let doc = state.documents.find((d) => d.id === params.id)
  if (!doc) {
    const source = mySources().find((s) => s.id === params.id)
    doc = {
      id: `d${Date.now()}`,
      revision: 1,
      applicationId: null,
      title: source?.fileName ?? ME_DOCUMENTS_COPY.titles.fallback,
      kind: 'HUB_PROFILE',
      status: 'DRAFT',
      latestVersionId: 'v1',
      updatedAt: new Date().toISOString(),
    }
    state.documents = [doc, ...state.documents]
  }
  return { data: { documentId: doc.id, applicationId: doc.applicationId } }
})
