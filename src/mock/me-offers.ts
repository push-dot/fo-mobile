import type {
  Offer,
  OfferMessage,
  OfferPosting,
} from '@push/api-client'
import { ME_OFFERS_COPY, MOCK_MOAPAY, MOCK_TIMING } from './constants'
import { mock, page } from './server'
import { ago, D, H, ME, ME_SENDER, notFound, on, withTotal } from './me-base'
import type { MockBlockedUser, MockMessageBody, MockReplyBody, MockUserIdBody } from './types'

const offerPosting: OfferPosting = { id: 'p25', company: MOCK_MOAPAY, title: ME_OFFERS_COPY.postingTitle, imageUrl: null }
const user = (id: string, [displayName, companyName, headline]: readonly [string, string, string]) => ({
  id,
  displayName,
  avatarUrl: null,
  companyName,
  headline,
})
const offer = (
  o: Pick<Offer, 'id' | 'sender' | 'recipient' | 'message' | 'status' | 'createdAt'> &
    Partial<Offer>,
): Offer => ({
  posting: null,
  readAt: o.status === 'SENT' ? null : o.createdAt,
  ...o,
})
const received: Offer[] = [
  offer({
    id: 'o1',
    sender: user('u-jihyun', ME_OFFERS_COPY.people.jihyun),
    recipient: ME_SENDER,
    message: ME_OFFERS_COPY.messages.o1,
    posting: offerPosting,
    status: 'SENT',
    createdAt: on(10, 20, 1, 42),
  }),
  offer({
    id: 'o2',
    sender: user('u3', ME_OFFERS_COPY.people.doyun),
    recipient: ME_SENDER,
    message: ME_OFFERS_COPY.messages.o2,
    status: 'SENT',
    createdAt: ago(D + 3 * H),
  }),
  offer({
    id: 'o3',
    sender: user('u4', ME_OFFERS_COPY.people.jiwoo),
    recipient: ME_SENDER,
    message: ME_OFFERS_COPY.messages.o3,
    status: 'ACCEPTED',
    createdAt: on(10, 14, 10),
  }),
  offer({
    id: 'o4',
    sender: { ...user('u-greenticket', ME_OFFERS_COPY.people.greenticket), kind: 'COMPANY' as const },
    recipient: ME_SENDER,
    message: ME_OFFERS_COPY.messages.o4,
    status: 'DECLINED',
    createdAt: on(10, 2, 15),
  }),
  offer({
    id: 'o8',
    sender: { ...user('u-nuri', ME_OFFERS_COPY.people.nuri), kind: 'COMPANY' as const },
    recipient: ME_SENDER,
    message: ME_OFFERS_COPY.messages.o8,
    status: 'READ',
    createdAt: on(9, 18, 10),
  }),
]
const sent: Offer[] = [
  offer({
    id: 'o5',
    sender: ME_SENDER,
    recipient: user('u2', ME_OFFERS_COPY.people.haeun),
    message: ME_OFFERS_COPY.messages.o5,
    status: 'SENT',
    createdAt: ago(D + 5 * H),
  }),
  offer({
    id: 'o6',
    sender: ME_SENDER,
    recipient: user('u4', ME_OFFERS_COPY.people.jiwoo),
    message: ME_OFFERS_COPY.messages.o6,
    status: 'ACCEPTED',
    createdAt: on(10, 14, 9),
  }),
  offer({
    id: 'o7',
    sender: ME_SENDER,
    recipient: user('u5', ME_OFFERS_COPY.people.minjae),
    message: ME_OFFERS_COPY.messages.o7,
    status: 'DECLINED',
    createdAt: on(10, 3, 18),
  }),
]
const messages: Record<string, OfferMessage[]> = {
  o3: [
    {
      id: 'm1',
      offerId: 'o3',
      sender: ME,
      body: ME_OFFERS_COPY.thread.m1,
      createdAt: on(10, 14, 12),
    },
    {
      id: 'm2',
      offerId: 'o3',
      sender: { id: 'u4', displayName: ME_OFFERS_COPY.people.jiwoo[0] },
      body: ME_OFFERS_COPY.thread.m2,
      createdAt: on(10, 14, 13),
    },
  ],
  o6: [
    {
      id: 'm3',
      offerId: 'o6',
      sender: { id: 'u4', displayName: ME_OFFERS_COPY.people.jiwoo[0] },
      body: ME_OFFERS_COPY.thread.m3,
      createdAt: on(10, 15, 9),
    },
  ],
}

const findOffer = (id: string) => received.find((o) => o.id === id) ?? sent.find((o) => o.id === id)
const update = (id: string, patch: Partial<Offer>) => {
  const o = findOffer(id)
  if (!o) return notFound
  Object.assign(o, patch)
  return { data: o1View(o) }
}

const o1Row = (o: Offer): Offer =>
  o.id === 'o1'
    ? { ...o, message: ME_OFFERS_COPY.messages.o1Row, createdAt: ago(2 * H + 10 * 60_000) }
    : o
const archivedAt = new Map<string, string>([['o8', on(9, 20, 9)]])
const blockedMe = new Set<string>()
export const setBlockedByThem = (enabled: boolean) => {
  blockedMe.clear()
  if (enabled) ['u-jihyun', 'u4'].forEach((id) => blockedMe.add(id))
}
export const blockedViewer = (userId: string) => blockedMe.has(userId)
const blockedBody = (what: string) => ({ status: 403, body: { error: { code: 'BLOCKED', message: `this user is not accepting ${what} from you` } } })
const badRequest = (field: string, message: string) => ({
  status: 400,
  body: { error: { code: 'VALIDATION_ERROR', message, details: { field } } },
})
const blockedUsers = new Map<string, MockBlockedUser>([
  ['u-blocked-jihyun', { displayName: ME_OFFERS_COPY.blocked.jihyun, createdAt: on(11, 7, 9) }],
  ['u-blocked-minjae', { displayName: ME_OFFERS_COPY.blocked.minjae, createdAt: on(10, 3, 9) }],
])
const otherParty = (o: Offer) => (o.sender.id === ME.id ? o.recipient.id : o.sender.id)
mock('GET', 'me/offers', ({ query }) => {
  const box = query.get('box')
  if (box !== 'received' && box !== 'sent') return badRequest('box', 'must be received or sent')
  const archived = query.get('archived')
  if (archived !== null && archived !== '0' && archived !== '1') return badRequest('archived', 'must be 0 or 1')
  const rows = (box === 'sent' ? sent : received.map(o1Row))
    .filter((o) => archivedAt.has(o.id) === (archived === '1') && !blockedUsers.has(otherParty(o)))
    .map((o) => ({ ...o, archivedAt: archivedAt.get(o.id) ?? null }))
  return withTotal(rows, query, rows.length)
})
mock('POST', 'me/offers/:id/archive', ({ params }) => {
  const o = findOffer(params.id!)
  if (!o) return notFound
  archivedAt.set(o.id, new Date().toISOString())
  return { data: { ...o, archivedAt: archivedAt.get(o.id) } }
})
mock('POST', 'me/offers/:id/unarchive', ({ params }) => {
  const o = findOffer(params.id!)
  if (!o) return notFound
  archivedAt.delete(o.id)
  return { data: { ...o, archivedAt: null } }
})
mock('POST', 'me/offers/:id/report', ({ params }) => (findOffer(params.id!) ? undefined : notFound))
const partyName = (id: string) =>
  [...received, ...sent].flatMap((o) => [o.sender, o.recipient]).find((p) => p.id === id)?.displayName
mock('POST', 'me/blocks', ({ body }) => {
  const userId = (body as MockUserIdBody | undefined)?.userId
  if (typeof userId !== 'string')
    return { status: 400, body: { error: { code: 'VALIDATION_ERROR', message: 'userId must be a UUID', details: { field: 'userId' } } } }
  if (userId === ME.id)
    return { status: 400, body: { error: { code: 'VALIDATION_ERROR', message: 'cannot block yourself', details: { field: 'userId' } } } }
  const displayName = partyName(userId)
  if (!displayName) return notFound
  if (!blockedUsers.has(userId)) blockedUsers.set(userId, { displayName, createdAt: new Date().toISOString() })
})
mock('DELETE', 'me/blocks/:userId', ({ params }) => {
  blockedUsers.delete(params.userId!)
})
mock('GET', 'me/blocks', ({ query }) => {
  const limit = query.get('limit')
  if (limit && !/^[1-9]\d*$/.test(limit))
    return { status: 400, body: { error: { code: 'VALIDATION_ERROR', message: 'must be a positive integer', details: { field: 'limit' } } } }
  const rows = [...blockedUsers]
    .sort(([ai, a], [bi, b]) => b.createdAt.localeCompare(a.createdAt) || bi.localeCompare(ai))
    .map(([id, b]) => ({ user: { id, displayName: b.displayName }, createdAt: b.createdAt }))
  return page(rows, new URLSearchParams({ limit: String(Math.min(Number(limit ?? 50), 100)), cursor: query.get('cursor') ?? '' }), true)
})
const o1DetailAt = () => {
  const d = new Date(2026, 9, 20, 1, 42)
  return new Date(d.getUTCDate() < 20 ? d.getTime() + D : d.getTime()).toISOString()
}
const o1View = (o: Offer): Offer =>
  o.id !== 'o1' ? o : o.status === 'ACCEPTED' ? { ...o, message: ME_OFFERS_COPY.messages.o1Opening } : { ...o, createdAt: o1DetailAt() }
mock('GET', 'me/offers/:id', ({ params }) => {
  const o = findOffer(params.id!)
  if (!o) return notFound
  if (o.recipient.id === ME.id && !o.readAt)
    Object.assign(o, {
      readAt: new Date().toISOString(),
      status: o.status === 'SENT' ? 'READ' : o.status,
    })
  return { data: { ...o1View(o), archivedAt: archivedAt.get(o.id) ?? null } }
})
const o1Thread = (typed: string): OfferMessage[] => [
  {
    id: 'm-o1-1',
    offerId: 'o1',
    sender: ME,
    body: ME_OFFERS_COPY.replyAlias[typed.trim().toLowerCase()] ?? typed,
    createdAt: on(10, 20, 9, 10),
  },
  {
    id: 'm-o1-2',
    offerId: 'o1',
    sender: { id: 'u-jihyun', displayName: ME_OFFERS_COPY.blocked.jihyun },
    body: ME_OFFERS_COPY.thread.o1Reply,
    createdAt: on(10, 20, 10, 2),
  },
]
mock('POST', 'me/offers/:id/accept', async ({ params, body }) => {
  await new Promise((r) => setTimeout(r, MOCK_TIMING.acceptOfferMs))
  const reply = (body as MockReplyBody | undefined)?.reply
  if (params.id === 'o1') messages.o1 = reply ? o1Thread(reply) : []
  else if (reply)
    (messages[params.id!] ??= []).push({
      id: `m${Date.now()}`,
      offerId: params.id!,
      sender: ME,
      body: reply,
      createdAt: new Date().toISOString(),
    })
  return update(params.id!, { status: 'ACCEPTED' })
})
mock('POST', 'me/offers/:id/decline', ({ params }) => update(params.id!, { status: 'DECLINED' }))
mock('GET', 'me/offers/:id/messages', ({ params, query }) =>
  page(messages[params.id!] ?? [], query),
)
mock('POST', 'me/offers/:id/messages', ({ params, body }) => {
  const o = findOffer(params.id!)
  if (!o) return notFound
  if (o.status !== 'ACCEPTED') return { status: 409, body: { error: { code: 'CONFLICT', message: 'offer is not accepted' } } }
  if (blockedMe.has(otherParty(o))) return blockedBody('messages')
  if ((ME_OFFERS_COPY.failingBodies as readonly string[]).includes((body as MockMessageBody).body))
    return { status: 500, body: { error: { code: 'INTERNAL', message: ME_OFFERS_COPY.sendFailed } } }
  const m: OfferMessage = {
    id: `m${Date.now()}`,
    offerId: params.id!,
    sender: ME_SENDER,
    body: (body as MockMessageBody).body,
    createdAt: new Date().toISOString(),
  }
  ;(messages[params.id!] ??= []).push(m)
  return { status: 201, body: { data: m } }
})
