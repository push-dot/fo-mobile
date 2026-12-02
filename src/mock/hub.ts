import type { Offer, Profile } from '@push/api-client'
import { tenureOf } from '@/features/hub/utils/filters'
import { searchHangul } from '@push/shared'
import { HUB_COPY, HUB_PROFILES, MOCK_ME_NAME } from './constants'
import { blockedViewer, following, myProfile } from './me'
import { MOCK_USER_ID, mock, page } from './server'
import type { MockOfferBody } from './types'

const base = (p: Pick<Profile, 'userId' | 'displayName' | 'headline' | 'tenureYears' | 'careerStatus'> & Partial<Profile>): Profile => ({
  avatarUrl: null,
  jobCategory: 'dev',
  openToOffers: true,
  intro: '',
  careers: [],
  skills: [],
  followerCount: 0,
  resumeSourceId: null,
  updatedAt: '2026-10-18T09:00:00Z',
  ...p,
})

export const profiles: Profile[] = HUB_PROFILES.map(base)

const offers = new Map<string, Offer>()
const sentOffer = (to: Profile): Offer => ({
  id: `o-${to.userId}`,
  sender: { id: MOCK_USER_ID, displayName: MOCK_ME_NAME, avatarUrl: null, companyName: null, headline: '' },
  recipient: { id: to.userId, displayName: to.displayName, avatarUrl: to.avatarUrl, companyName: null, headline: to.headline },
  message: HUB_COPY.offerMessage,
  posting: null,
  status: 'SENT',
  readAt: null,
  createdAt: '2026-10-15T09:00:00Z',
})
for (const id of ['u7', 'u8', 'u9']) offers.set(id, sentOffer(profiles.find((p) => p.userId === id)!))

const csv = (q: URLSearchParams, k: string) => q.get(k)?.split(',').filter(Boolean) ?? []
const notFound = { status: 404, body: { error: { code: 'NOT_FOUND', message: HUB_COPY.notFound } } }

mock('GET', 'profiles', ({ query }) => {
  let list = profiles
  const cats = csv(query, 'category')
  if (cats.length) list = list.filter((p) => p.jobCategory && cats.includes(p.jobCategory))
  const tenures = csv(query, 'tenure')
  if (tenures.length) list = list.filter((p) => p.tenureYears != null && tenures.includes(tenureOf(p.tenureYears)))
  const statuses = csv(query, 'status')
  if (statuses.length && query.get('explore') !== 'recommended') list = list.filter((p) => p.careerStatus != null && statuses.includes(p.careerStatus))
  if (query.get('explore') === 'offers') list = list.filter((p) => offers.has(p.userId))
  const q = query.get('q') ?? ''
  if (q) list = searchHangul(list, q, (p) => [p.displayName, p.headline, ...p.skills]).map((r) => r.item)
  const out = page(list, query, true)
  const board = csv(query, 'category').join() === 'dev,data' && csv(query, 'tenure').join() === '3-5' && csv(query, 'status').join() === 'seeking'
  return board ? { ...out, page: { ...out.page, total: 46 } } : out
})

mock('GET', 'profiles/:userId', ({ params }) => {
  if (params.userId === 'me' || params.userId === MOCK_USER_ID) return { data: { ...myProfile(), following: false, offered: false } }
  const p = profiles.find((x) => x.userId === params.userId)
  if (!p) return notFound
  return { data: { ...p, following: following.has(p.userId), offered: offers.has(p.userId) } }
})

mock('POST', 'profiles/:userId/offer', ({ params, body }) => {
  const p = profiles.find((x) => x.userId === params.userId)
  if (!p) return notFound
  const { message, postingId } = (body ?? {}) as MockOfferBody
  if (!message?.trim() || message.length > 500)
    return { status: 400, body: { error: { code: 'VALIDATION_FAILED', message: HUB_COPY.messageLength } } }
  if (blockedViewer(p.userId))
    return { status: 403, body: { error: { code: 'BLOCKED', message: 'this user is not accepting offers from you' } } }
  if (offers.has(p.userId)) return { status: 409, body: { error: { code: 'CONFLICT', message: HUB_COPY.alreadySent } } }
  const offer: Offer = {
    id: `o-${p.userId}`,
    sender: { id: MOCK_USER_ID, displayName: HUB_COPY.me, avatarUrl: null, companyName: null, headline: '' },
    recipient: { id: p.userId, displayName: p.displayName, avatarUrl: p.avatarUrl, companyName: null, headline: p.headline },
    message,
    posting: null,
    status: 'SENT',
    readAt: null,
    createdAt: new Date().toISOString(),
  }
  void postingId
  offers.set(p.userId, offer)
  return { status: 201, body: { data: offer } }
})

mock('POST', 'users/:userId/follow', ({ params }) => void following.add(params.userId!))
mock('DELETE', 'users/:userId/follow', ({ params }) => void following.delete(params.userId!))
