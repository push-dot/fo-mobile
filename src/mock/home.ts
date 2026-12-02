import type { AppNotification, Post, Posting, Profile } from '@push/api-client'
import { searchHangul } from '@push/shared'
import { forgetRequiredTerms } from './chat'
import { HOME_NOTIFICATIONS, HOME_PEOPLE, HOME_POSTS, HOME_SEARCH, MOCK_ME_NAME, MOCK_TIMING } from './constants'
import { postings } from './postings'
import { MOCK_USER_ID, mock, page } from './server'
import type { MockCodeBody, MockReadBody, MockSearchKind as SearchKind } from './types'

const person = (p: Pick<Profile, 'userId' | 'displayName' | 'headline' | 'tenureYears'> & Partial<Profile>): Profile => ({
  avatarUrl: null,
  jobCategory: 'dev',
  careerStatus: 'seeking',
  openToOffers: true,
  intro: '',
  careers: [],
  skills: [],
  followerCount: 0,
  resumeSourceId: null,
  updatedAt: '2026-10-19T09:00:00Z',
  ...p,
})
const people: Profile[] = HOME_PEOPLE.map((p) => person({ ...p, skills: 'skills' in p ? [...p.skills] : [] }))

const post = (id: string, name: string, title: string, body: string, category: Post['category'], commentCount: number, createdAt: string): Post => ({
  id,
  author: { id: `u-${id}`, displayName: name },
  category,
  title,
  body,
  imageUrls: [],
  commentCount,
  viewCount: 120,
  createdAt,
})
const posts: Post[] = [
  post('post-1', ...HOME_POSTS['post-1'], 'career', 24, new Date(Date.now() - 2 * 3600_000).toISOString()),
  post('s2', ...HOME_POSTS['s2'], 'dev', 31, '2026-10-09T09:00:00Z'),
  post('s3', ...HOME_POSTS['s3'], 'dev', 57, '2026-10-02T09:00:00Z'),
  post('s4', ...HOME_POSTS['s4'], 'work', 19, '2026-09-28T09:00:00Z'),
  post('s5', ...HOME_POSTS['s5'], 'career', 3, '2026-09-20T09:00:00Z'),
  post('s6', ...HOME_POSTS['s6'], 'dev', 8, '2026-09-15T09:00:00Z'),
  post('s7', ...HOME_POSTS['s7'], 'coffeechat', 2, '2026-09-10T09:00:00Z'),
]

const BOARD_QUERY = HOME_SEARCH.boardQuery
const BOARD_TOTALS = { postings: 24, people: 8, posts: 13 }
const BOARD_ORDER = {
  postings: ['p1', 'p9', 'p10', 'p3', 'p11', 'p12'],
  people: ['u-taeyoon', 'u-subin', 'u-hyunwoo', 'u4'],
  posts: ['post-1', 's2', 's3', 's4'],
}
const onlyOrdered = <T,>(items: T[], idOf: (t: T) => string, order: string[]) => order.flatMap((id) => items.filter((t) => idOf(t) === id))
const BOARD_TITLES = HOME_SEARCH.boardTitles

const SEARCH_KINDS = Object.keys(BOARD_TOTALS) as SearchKind[]

const searchHits = (type: SearchKind, q: string): (Posting | Profile | Post)[] => {
  const board = q.trim() === BOARD_QUERY
  const rank = <T,>(items: T[], fields: (t: T) => string[], idOf: (t: T) => string) => {
    const found = searchHangul(items, q, fields).map((h) => h.item)
    return board ? onlyOrdered(found, idOf, BOARD_ORDER[type]) : found
  }
  return type === 'people'
    ? rank(people, (p) => [p.displayName, p.headline, ...p.skills], (p) => p.userId)
    : type === 'posts'
      ? rank(posts, (p) => [p.title, p.body], (p) => p.id)
      : rank(board ? postings.map((p) => ({ ...p, title: BOARD_TITLES[p.id] ?? p.title })) : postings, (p) => [p.title, p.company], (p) => p.id)
}

const searchTotal = (type: SearchKind, q: string, hits = searchHits(type, q)) => (q.trim() === BOARD_QUERY ? BOARD_TOTALS[type] : hits.length)

mock('GET', 'search', ({ query }) => {
  const q = query.get('q') ?? ''
  const type = SEARCH_KINDS.find((k) => k === query.get('type')) ?? 'postings'
  const hits = searchHits(type, q)
  const out = page<Posting | Profile | Post>(hits, query, true)
  return { ...out, page: { ...out.page, total: searchTotal(type, q, hits) } }
})

mock('GET', 'search/counts', ({ query }) => {
  const q = query.get('q') ?? ''
  return { data: Object.fromEntries(SEARCH_KINDS.map((k) => [k, searchTotal(k, q)])) }
})

mock('GET', 'search/trending', () => ({
  data: {
    terms: HOME_SEARCH.trendingTerms.map((term, i) => ({ term, count: 80 - i * 7 })),
    skills: ['React', 'TypeScript', 'Python', 'Go', 'Kubernetes'].map((id, i) => ({ id, count: 120 - i * 11 })),
  },
}))

const startOfToday = new Date().setHours(0, 0, 0, 0)
const today = (minutesAgo: number) => new Date(Math.max(startOfToday, Date.now() - minutesAgo * 60_000)).toISOString()
const daysAgo = (n: number, hour: number) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}
const READ = daysAgo(0, 0)
const morning = () => new Date(Math.max(startOfToday, Math.min(new Date().setHours(9, 0, 0, 0), Date.now() - 181 * 60_000))).toISOString()
const notifications: AppNotification[] = [
  { id: 'n1', type: 'APPLICATION_STAGE', title: HOME_NOTIFICATIONS.stage, body: HOME_NOTIFICATIONS.bodies.n1, target: { kind: 'activity', id: 'a1' }, readAt: null, createdAt: today(0) },
  { id: 'n2', type: 'AI_DONE', title: HOME_NOTIFICATIONS.botDone, body: HOME_NOTIFICATIONS.bodies.n2, target: { kind: 'conversation', id: 'c1' }, readAt: null, createdAt: today(10) },
  { id: 'n3', type: 'OFFER', title: HOME_NOTIFICATIONS.offer, body: HOME_NOTIFICATIONS.bodies.n3, target: { kind: 'offer', id: 'o1' }, readAt: null, createdAt: today(120) },
  { id: 'n4', type: 'DEADLINE', title: HOME_NOTIFICATIONS.deadline, body: HOME_NOTIFICATIONS.bodies.n4, target: { kind: 'posting', id: 'p2' }, readAt: READ, createdAt: morning() },
  { id: 'n5', type: 'COMMENT', title: HOME_NOTIFICATIONS.comment, body: HOME_NOTIFICATIONS.bodies.n5, target: { kind: 'post', id: 'post-1' }, readAt: READ, createdAt: daysAgo(1, 15) },
  { id: 'n6', type: 'DEADLINE', title: HOME_NOTIFICATIONS.deadline, body: HOME_NOTIFICATIONS.bodies.n6, target: { kind: 'posting', id: 'p3' }, readAt: READ, createdAt: daysAgo(3, 10) },
  { id: 'n7', type: 'AI_DONE', title: HOME_NOTIFICATIONS.botDone, body: HOME_NOTIFICATIONS.bodies.n7, target: { kind: 'conversation', id: 'c2' }, readAt: READ, createdAt: daysAgo(4, 18) },
  { id: 'n8', type: 'OFFER', title: HOME_NOTIFICATIONS.offer, body: HOME_NOTIFICATIONS.bodies.n8, target: { kind: 'offer', id: 'o2' }, readAt: READ, createdAt: daysAgo(12, 11) },
]

export const unreadDeadline = () => {
  const n = notifications.find((x) => x.id === 'n4')
  if (n) n.readAt = null
}

mock('GET', 'me/notifications', ({ query }) => page(notifications, query))
mock('POST', 'me/notifications/read', ({ body }) => {
  const b = (body ?? {}) as MockReadBody
  const now = new Date().toISOString()
  for (const n of notifications) if (!n.readAt && (b.all || b.ids?.includes(n.id))) n.readAt = now
  if (b.all) notifications.splice(0, notifications.length, ...notifications.filter((n) => n.createdAt < new Date(startOfToday).toISOString()))
})

const authError = (status: number, code: string, message: string, details?: Record<string, unknown>) => ({ status, body: { error: { code, message, details } } })
const EXISTING_ACCOUNT = new Set(['482444', '482555', '482666'])
mock('POST', 'auth/phone/send', () => ({ data: { cooldownSeconds: MOCK_TIMING.phoneCooldownSeconds, expiresAt: new Date(Date.now() + MOCK_TIMING.phoneExpiresMs).toISOString() } }))
mock('POST', 'auth/phone/verify', ({ body }) => {
  const code = (body as MockCodeBody | undefined)?.code
  if (code === '482111') return authError(400, 'PHONE_CODE_INVALID', 'invalid code')
  if (code === '482222') return authError(400, 'PHONE_CODE_EXPIRED', 'expired code')
  if (code === '482333') return authError(429, 'RATE_LIMITED', 'too many attempts')
  const existing = EXISTING_ACCOUNT.has(code ?? '')
  if (!existing) forgetRequiredTerms()
  return { data: { accessToken: 'mock-phone-token', refreshToken: '', expiresIn: MOCK_TIMING.tokenExpiresSeconds, user: { id: MOCK_USER_ID, displayName: MOCK_ME_NAME, locale: 'ko' }, created: !existing } }
})
