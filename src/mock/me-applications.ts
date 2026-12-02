import type {
  Application,
} from '@push/api-client'
import { appliedOnly } from '@/features/my/utils/applied-only'
import type { ApplicationDetail } from '@/features/my'
import { ME_APPLICATIONS_COPY as COPY } from './constants'
import { mock, page } from './server'
import { on } from './me-base'

const app = (
  id: string,
  jobId: string,
  [company, title]: readonly [string, string],
  stage: Application['stage'],
  at: string,
): Application => ({
  id,
  revision: 1,
  jobId,
  company,
  title,
  stage,
  appliedAt: at,
  createdAt: at,
})
const applications: Application[] = [
  { ...app('a1', 'p1', COPY.rows.a1, 'INTERVIEW', on(10, 14)), fitScore: 69 },
  app('a2', 'p3', COPY.rows.a2, 'SCREENING', on(10, 10)),
  app('a3', 'p8', COPY.rows.a3, 'APPLIED', on(10, 16)),
  app('a4', 'p7', COPY.rows.a4, 'ACCEPTED', on(9, 22)),
  app('a5', 'p6', COPY.rows.a5, 'REJECTED', on(9, 8)),
  ...COPY.ready.map(([id, company, title, fitScore]) => ({
    ...app(id, 'p1', [company, title], 'READY', on(10, 1)),
    appliedAt: null,
    fitScore,
  })),
]
mock('GET', 'applications', ({ query }) => {
  const applied = query.get('applied') === 'true'
  return page(applied ? appliedOnly(applications) : applications, query, applied)
})
const appliedDetail: Record<string, Omit<ApplicationDetail, keyof Application>> = {
  a1: {
    stageEnteredAt: { APPLIED: on(10, 14), SCREENING: on(10, 17), INTERVIEW: on(10, 21) },
    fit: {
      fitScore: 6.9,
      parts: { techStack: 7.5, experienceLink: 7.0, careerLevel: 8.0, keyword: 4.5, domain: 5.0 },
      topGap: COPY.topGap,
      plan: 'PRO',
      reachable: 8.2,
      documentId: 'd-a1',
      documentTitle: COPY.documentTitle,
    },
  },
}
mock('GET', 'applications/:id', ({ params }) => {
  const a = applications.find((x) => x.id === params.id)
  return a
    ? { data: { ...a, ...appliedDetail[a.id] } }
    : { status: 404, body: { error: { code: 'NOT_FOUND', message: COPY.notFound } } }
})
