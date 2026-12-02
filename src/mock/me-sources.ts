import type {
  Source,
} from '@push/api-client'
import type { ResumeDraft } from '@/features/my'
import { removeChatDoc } from './chat-docs'
import { ME_DOCUMENTS_COPY, ME_PROFILE_COPY, ME_SOURCES_COPY, MOCK_ME_NAME, MOCK_MOAPAY, MOCK_TIMING } from './constants'
import { mock, page, pdfResponse } from './server'
import { on } from './me-base'
import type { MockFileNameBody, MockFileNameInput, MockMultipartBody, MockSourcesState } from './types'

const src = (id: string, fileName: string, size: number, createdAt: string): Source => ({
  id,
  fileName,
  mimeType: fileName.endsWith('.pdf')
    ? 'application/pdf'
    : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  size,
  sha256: id,
  status: 'READY',
  createdAt,
})
const state: MockSourcesState = {
  sources: [
    src('s1', ME_SOURCES_COPY.files.s1, 2_400_000, on(10, 12)),
    { ...src('s2', ME_SOURCES_COPY.files.s2, 640_000, on(9, 28)), jobId: 'j-read' },
    { ...src('s3', ME_SOURCES_COPY.files.s3, 8_100_000, on(8, 3)), status: 'FAILED' },
  ],
}

export const mySources = () => state.sources
const applySources = () => [
  { ...src('s-ai', ME_SOURCES_COPY.files.ai, 186_000, on(11, 13)), origin: 'AI' },
  ...state.sources.filter((s) => s.id !== 's2').map((s) => ({ ...s, origin: 'UPLOAD', ...(s.id === 's3' ? { kind: 'PORTFOLIO' } : {}) })),
]
mock('GET', 'sources', ({ query }) => page(query.get('kind') ? state.sources : applySources(), query))
mock('GET', 'ai/jobs/:id', ({ params }) =>
  params.id === 'j-read'
    ? {
        data: {
          id: 'j-read',
          type: 'INGEST',
          status: 'RUNNING',
          progress: null,
          result: null,
          error: null,
          createdAt: on(9, 28),
          updatedAt: on(9, 28),
        },
      }
    : { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_SOURCES_COPY.jobNotFound } } },
)
mock('GET', 'sources/:id', ({ params }) => {
  const s = state.sources.find((x) => x.id === params.id)
  return s
    ? { data: s }
    : { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_DOCUMENTS_COPY.notFound } } }
})
mock('GET', 'sources/:id/content', ({ params }) =>
  state.sources.some((x) => x.id === params.id) ? pdfResponse() : { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_DOCUMENTS_COPY.notFound } } },
)
mock('PATCH', 'sources/:id', ({ params, body }) => {
  const s = state.sources.find((x) => x.id === params.id)
  const fileName = typeof (body as MockFileNameBody)?.fileName === 'string' ? (body as MockFileNameInput).fileName.trim() : ''
  if (!s) return { status: 404, body: { error: { code: 'NOT_FOUND', message: ME_DOCUMENTS_COPY.notFound } } }
  if (!fileName || fileName.length > 200) return { status: 400, body: { error: { code: 'VALIDATION_ERROR', message: ME_SOURCES_COPY.badName } } }
  s.fileName = fileName
  return { data: s }
})
mock('DELETE', 'sources/:id', ({ params }) => {
  state.sources = state.sources.filter((x) => x.id !== params.id)
  removeChatDoc(params.id!)
})
mock('POST', 'sources', async ({ body }) => {
  const parts =
    (
      body as MockMultipartBody
    )?.getParts?.() ?? []
  const file = parts.find((p) => p.fieldName === 'file') ?? parts[0]
  await new Promise((r) => setTimeout(r, MOCK_TIMING.uploadMs))
  const s = src(
    `s${Date.now()}`,
    file?.name ?? ME_SOURCES_COPY.files.upload,
    file?.size ?? 1_800_000,
    new Date().toISOString(),
  )
  state.sources = [s, ...state.sources]
  return { data: s }
})

const draft: ResumeDraft = {
  pageCount: 2,
  email: 'seojun.kim@example.com',
  links: ['github.com/seojun'],
  mainSkills: ['Kotlin', 'Spring Boot'],
  profile: {
    displayName: MOCK_ME_NAME,
    headline: ME_PROFILE_COPY.headline,
    jobCategory: 'dev',
    tenureYears: 4,
    intro: ME_SOURCES_COPY.draftIntro,
    careers: [
      {
        company: MOCK_MOAPAY,
        role: ME_PROFILE_COPY.moaRole,
        startedOn: '2022-03',
        endedOn: null,
        description: ME_SOURCES_COPY.draftMoa,
      },
      {
        company: ME_PROFILE_COPY.haru,
        role: ME_PROFILE_COPY.haruRole,
        startedOn: '2021-01',
        endedOn: '2022-02',
        description: '',
      },
    ],
    skills: ['Kotlin', 'Java', 'Spring Boot', 'JPA', 'MySQL', 'Kafka', 'Redis'],
  },
}
mock('GET', 'sources/:id/profile-draft', () => ({ data: draft }))
