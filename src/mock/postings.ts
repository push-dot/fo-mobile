import type { Posting, PostingDetail } from '@push/api-client'
import { dropDeadlineEvent, putDeadlineEvent } from './calendar-deadlines'
import {
  POSTING_COPY,
  POSTING_DETAILS,
  POSTING_HOME_LATEST_TITLES,
  POSTING_LOCATION_COUNTS,
  POSTING_OWN_COMPANY,
  POSTING_ROWS,
  POSTING_SHEET_TITLES,
  POSTING_SHOWN_TOTALS,
} from './constants'
import { mock, page } from './server'

const base = (p: Partial<Posting> & Pick<Posting, 'id' | 'company' | 'title' | 'location' | 'careerMin'>): Posting => ({
  jobCategory: 'dev',
  imageUrl: null,
  skills: [],
  careerMax: null,
  employmentType: 'full_time',
  deadline: null,
  bookmarked: false,
  applied: false,
  sourceUrl: null,
  createdAt: '2026-10-19T09:00:00Z',
  ...p,
})

const DAY = 86_400_000
const inDays = (n: number) => {
  const d = new Date(Date.now() + n * DAY)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const postings: Posting[] = POSTING_ROWS.map(({ deadlineIn, ...p }) => base({ ...p, deadline: deadlineIn === null ? null : inDays(deadlineIn) }))

export const closeMoapay = () => {
  const p = postings.find((x) => x.id === 'p1')
  if (p) p.deadline = inDays(7)
}



const days = (iso: string | null) => (iso ? (Date.parse(iso) - Date.now()) / DAY : Infinity)
const csv = (q: URLSearchParams, k: string) => q.get(k)?.split(',').filter(Boolean) ?? []

const views: Record<string, number> = { p6: 980, p5: 870, p4: 760, p1: 650, p2: 540, p14: 430, p9: 320 }

const BUCKETS: Record<string, [number, number]> = { '0': [0, 0], '1-3': [1, 3], '4-6': [4, 6], '7-9': [7, 9], '10+': [10, Infinity] }
const inBucket = (p: Posting, key: string) => {
  const [lo, hi] = BUCKETS[key] ?? [0, Infinity]
  return p.careerMin <= hi && (p.careerMax ?? Infinity) >= lo
}
const inLocation = (p: Posting, loc: string) => p.location === loc || p.location.startsWith(`${loc} `)

const filter = (query: URLSearchParams) => {
  let list = postings.filter((p) => days(p.deadline) >= 0)
  const q = query.get('q')?.trim().toLowerCase()
  if (q) list = list.filter((p) => `${p.company} ${p.title}`.toLowerCase().includes(q))
  const cats = csv(query, 'category')
  if (cats.length) list = list.filter((p) => cats.includes(p.jobCategory))
  const skills = csv(query, 'skills')
  if (skills.length) list = list.filter((p) => skills.some((s) => p.skills.includes(s)))
  const years = csv(query, 'careerYears')
  if (years.length) list = list.filter((p) => years.some((y) => inBucket(p, y)))
  const types = csv(query, 'employmentType')
  if (types.length) list = list.filter((p) => types.includes(p.employmentType))
  const locs = csv(query, 'location')
  if (locs.length) list = list.filter((p) => locs.some((l) => inLocation(p, l)))
  return list
}

const FILTER_KEYS = ['category', 'skills', 'careerYears', 'location', 'employmentType']
const shownTotal = (query: URLSearchParams, actual: number) => {
  const sort = query.get('sort')
  if (query.get('q') || query.get('deadlineWithin') || sort === 'deadline' || sort === 'popular') return actual
  const key = FILTER_KEYS.filter((k) => csv(query, k).length).map((k) => `${k}=${csv(query, k).join(',')}`).join('&')
  return POSTING_SHOWN_TOTALS[key] ?? actual
}

mock('GET', 'postings', ({ query }) => {
  let list = filter(query)
  const sort = query.get('sort')
  if (query.get('deadlineWithin') === '7' || sort === 'deadline') list = list.filter((p) => p.deadline !== null && p.deadline <= inDays(7))
  if (sort === 'deadline') list = list.sort((a, b) => a.deadline!.localeCompare(b.deadline!))
  else if (sort === 'popular') list = list.filter((p) => views[p.id]).sort((a, b) => views[b.id]! - views[a.id]!)
  else list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  if (query.get('limit') === '10' && (sort ?? 'latest') === 'latest') list = list.map((p) => ({ ...p, title: POSTING_HOME_LATEST_TITLES[p.id] ?? p.title }))
  const out = page(list, query, true)
  return { ...out, page: { ...out.page, total: shownTotal(query, list.length) } }
})

mock('GET', 'postings/locations', () => ({ data: POSTING_LOCATION_COUNTS.map(([location, count]) => ({ location, count })) }))

mock('GET', 'postings/:id', ({ params }) => {
  const p = postings.find((x) => x.id === params.id)
  if (!p) return { status: 404, body: { error: { code: 'NOT_FOUND', message: POSTING_COPY.notFound } } }
  const detail: PostingDetail = {
    ...p,
    description: POSTING_COPY.description,
    requirements: [],
    workConditions: {},
    ...POSTING_DETAILS[p.id],
  }
  return { data: detail }
})

const bookmarkOrder = ['p1', 'p7', 'p8', 'p2']
const setBookmark = (id: string, on: boolean) => {
  const p = postings.find((x) => x.id === id)
  if (!p) return
  p.bookmarked = on
  if (on) putDeadlineEvent(p)
  else dropDeadlineEvent(id)
  const rest = bookmarkOrder.filter((x) => x !== id)
  bookmarkOrder.splice(0, bookmarkOrder.length, ...(on ? [id, ...rest] : rest))
}
export const fewBookmarks = () => {
  bookmarkOrder.splice(2)
}
mock('POST', 'postings/:id/bookmark', ({ params }) => setBookmark(params.id!, true))
mock('DELETE', 'postings/:id/bookmark', ({ params }) => setBookmark(params.id!, false))
mock('GET', 'me/bookmarks', ({ query }) => {
  const list = bookmarkOrder.flatMap((id) => postings.find((p) => p.id === id) ?? []).map((p) => ({ ...p, bookmarked: true, location: p.id === 'p8' ? POSTING_COPY.pangyo : p.location }))
  return page(list, query)
})
mock('GET', 'companies/me/postings', ({ query }) => {
  const today = inDays(0)
  const list = postings
    .filter((p) => p.company === POSTING_OWN_COMPANY && p.deadline !== null && p.deadline >= today)
    .map((p) => ({ ...p, status: 'OPEN' as const, title: POSTING_SHEET_TITLES[p.id] ?? p.title }))
  return page(list, query)
})
mock('POST', 'postings/:id/apply', ({ params }) => {
  const p = postings.find((x) => x.id === params.id)
  if (p) {
    p.applied = true
    putDeadlineEvent(p, true)
  }
  return { status: 201, body: { data: { id: `a-${params.id}`, stage: 'APPLIED' } } }
})
