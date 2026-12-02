import type { BotContract } from '@push/api-client'
import { BOT_COLORS } from '@/features/bots/constants'
import { hasReferenceConsent } from '../consent-state'
import { postings } from '../postings'
import { mock } from '../server'
import type { BotFixture, MockLinkedPreview, MockRequest, MockUrlBody } from '../types'
import { BOT_LINK_PREVIEW } from '../constants'
import { atOf, botDtoOf } from './dto'
import { consentRequired, error, invalid, notFound } from './errors'
import { BOT_LIMITS as LIMITS, company } from './fixtures'
import { botState, emptyBot, fixtureOf, nextId } from './state'

const blankName = (b: Record<string, unknown>) => typeof b.displayName === 'string' && !b.displayName.trim()

const dto = (f: BotFixture, now = new Date()) => botDtoOf(f, now, botState.fixtures)

const inListOrder = (now: Date) => {
  const rank = new Map(botState.fixtures.map((f) => [f, f.bot.kind === 'push' ? Infinity : Date.parse(dto(f, now).lastActivityAt)]))
  return [...botState.fixtures].sort((a, b) => rank.get(b)! - rank.get(a)!)
}

const dayIn = (days: number, now: Date) => {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const detailOf = (f: BotFixture): BotContract.BotDetail => {
  const now = new Date()
  const p = f.detail.posting
  return {
    ...dto(f, now),
    posting: p && { id: p.id, title: p.title, deadline: p.deadlineIn === null ? null : dayIn(p.deadlineIn, now), closed: p.closed },
    fit: f.detail.fit,
    ...(f.detail.materialCount === undefined ? {} : { materialCount: f.detail.materialCount }),
    ...(f.detail.allowed ? { allowedSites: f.detail.allowed.map((s) => ({ id: s.id, host: s.host, allowedAt: s.at, kind: s.kind })) } : {}),
  }
}

const companyKey = (name: string) => name.trim().toLowerCase()
const companyBotOf = (name: string) => botState.fixtures.find((f) => f.bot.kind === 'company' && companyKey(f.bot.companyName) === companyKey(name))

mock('GET', 'bots', ({ query }) => {
  const postingId = query.get('postingId')
  if (postingId !== null) {
    const posting = postings.find((p) => p.id === postingId)
    const found = posting && companyBotOf(posting.company)
    const data: BotContract.Bot[] = found ? [dto(found)] : []
    return { data }
  }
  const now = new Date()
  const used = botState.fixtures.filter((f) => f.bot.kind === 'company').length
  const body: BotContract.BotList = { data: inListOrder(now).map((f) => dto(f, now)), limit: { plan: botState.plan, max: LIMITS[botState.plan], used, table: LIMITS } }
  return body
})

const CREATE_FIELDS = ['postingId', 'displayName', 'color']

mock('POST', 'bots', ({ body }) => {
  const b = (body ?? {}) as Record<string, unknown>
  const extra = Object.keys(b).find((k) => !CREATE_FIELDS.includes(k))
  if (extra) return invalid(extra, 'unknown field')
  const color = b.color ?? 'teal'
  if (!BOT_COLORS.some((c) => c === color)) return invalid('color', `must be one of ${BOT_COLORS.join(', ')}`)
  if (blankName(b)) return invalid('displayName', 'must not be blank')
  if (!hasReferenceConsent()) return consentRequired()
  const posting = postings.find((p) => p.id === b.postingId)
  if (!posting) return notFound()
  const existing = companyBotOf(posting.company)
  if (existing) return { status: 200, body: { data: dto(existing) } }
  const max = LIMITS[botState.plan]
  const used = botState.fixtures.filter((f) => f.bot.kind === 'company').length
  if (max !== null && used >= max) return error(403, 'BOT_LIMIT', 'company bot limit reached for your plan', { limit: max, plan: botState.plan })
  const name = typeof b.displayName === 'string' ? b.displayName.trim() : posting.company
  const made = company(
    { id: nextId('b'), name, companyName: posting.company, color: color as BotContract.BotColor, postingId: posting.id, createdAt: new Date().toISOString() },
    { detail: { posting: { id: posting.id, title: posting.title, deadlineIn: null, closed: false }, fit: null, materialCount: 0 } },
  )
  botState.fixtures = [...botState.fixtures, made]
  return { status: 201, body: { data: dto(made) } }
})

const LINKED: Record<string, MockLinkedPreview> = {
  'careers.moapay.co.kr/jobs/1042': { ...BOT_LINK_PREVIEW, postingId: 'p1', deadlineIn: 11, careerMin: 3, careerMax: null },
}

const canon = (url: URL) => `${url.hostname.toLowerCase()}${url.pathname.replace(/\/$/, '')}`

mock('POST', 'bots/link-preview', ({ body }) => {
  const raw = (body as MockUrlBody | undefined)?.url
  let url: URL
  try {
    url = new URL(String(raw))
  } catch {
    return invalid('url', 'must be an http(s) URL without credentials')
  }
  if (!/^https?:$/.test(url.protocol)) return invalid('url', 'must be an http(s) URL without credentials')
  const key = canon(url)
  const now = new Date()
  const linked = LINKED[key]
  if (linked) {
    const { deadlineIn, ...rest } = linked
    return { data: { status: 'found', ...rest, deadline: dayIn(deadlineIn, now), host: url.hostname } satisfies BotContract.LinkPreview }
  }
  const posting = postings.find((p) => p.sourceUrl && canon(new URL(p.sourceUrl)) === key)
  if (!posting) return { data: { status: 'not_a_posting' } satisfies BotContract.LinkPreview }
  const found: BotContract.LinkPreview = {
    status: 'found', postingId: posting.id, company: posting.company, title: posting.title, deadline: posting.deadline,
    careerMin: posting.careerMin, careerMax: posting.careerMax, location: posting.location || null, host: url.hostname,
  }
  return { data: found }
})

const SNIPPET = { before: 30, after: 60 }

export const snippetOf = (text: string, q: string) => {
  const chars = [...text]
  const found = text.toLowerCase().indexOf(q.toLowerCase())
  const at = found < 0 ? 0 : [...text.slice(0, found)].length
  const start = Math.max(0, at - SNIPPET.before)
  return (start > 0 ? '…' : '') + chars.slice(start, at + (found < 0 ? 0 : [...q].length) + SNIPPET.after).join('')
}

mock('GET', 'bots/search', ({ query }) => {
  const q = (query.get('q') ?? '').trim()
  if (!q || [...q].length > 200) return invalid('q', 'q must be 1-200 characters')
  const has = (text: string) => text.toLowerCase().includes(q.toLowerCase())
  const now = new Date()
  const bots = inListOrder(now)
    .filter((f) => has(f.bot.displayName) || has(f.bot.companyName) || has(f.detail.posting?.title ?? ''))
    .map((f) => ({ ...dto(f, now), line: f.detail.posting ? `${f.bot.companyName} · ${f.detail.posting.title}` : f.bot.displayName }))
  const rank = (f: BotFixture) => (f.bot.kind === 'push' ? 0 : 1)
  const hits = botState.fixtures
    .flatMap((f) => f.messages.filter((m) => has(m.text)).map((m) => ({ f, m, at: atOf(m.at, now) })))
    .sort((a, b) => rank(a.f) - rank(b.f) || b.at.getTime() - a.at.getTime())
  const limit = Math.min(Number(query.get('limit') ?? 20), 50)
  const start = Number(query.get('cursor') ?? 0)
  const pageHits = hits.slice(start, start + limit)
  const next = start + limit < hits.length ? String(start + limit) : null
  const data: BotContract.BotSearch = {
    bots,
    botTotal: bots.length,
    messages: pageHits.map(({ f, m, at }) => ({
      bot: { id: f.bot.id, kind: f.bot.kind, displayName: f.bot.displayName, color: f.bot.color },
      messageId: m.id,
      at: at.toISOString(),
      role: m.role,
      snippet: m.snippet?.toLowerCase().includes(q.toLowerCase()) ? m.snippet : snippetOf(m.text, q),
    })),
    messageTotal: hits.length,
  }
  return { data, page: { nextCursor: next, hasMore: next !== null } }
})

mock('GET', 'bots/:id', ({ params }) => {
  const f = fixtureOf(params.id!)
  return f ? { data: detailOf(f) } : notFound()
})

const PATCH_FIELDS = ['expectedRevision', 'displayName', 'notificationsMuted', 'color']

mock('PATCH', 'bots/:id', ({ params, body }) => {
  const f = fixtureOf(params.id!)
  if (!f) return notFound()
  const b = (body ?? {}) as Record<string, unknown>
  const extra = Object.keys(b).find((k) => !PATCH_FIELDS.includes(k) || (f.bot.kind === 'push' && k !== 'expectedRevision' && k !== 'notificationsMuted'))
  if (extra) return invalid(extra, 'unknown field')
  if (b.color !== undefined && !BOT_COLORS.some((c) => c === b.color)) return invalid('color', `must be one of ${BOT_COLORS.join(', ')}`)
  if (blankName(b)) return invalid('displayName', 'must not be blank')
  if (b.expectedRevision !== f.bot.revision) return error(409, 'REVISION_CONFLICT', 'bot changed', { currentRevision: f.bot.revision })
  f.bot = {
    ...f.bot,
    revision: f.bot.revision + 1,
    ...(typeof b.displayName === 'string' ? { displayName: b.displayName.trim() } : {}),
    ...(typeof b.notificationsMuted === 'boolean' ? { notificationsMuted: b.notificationsMuted } : {}),
    ...(b.color !== undefined ? { color: b.color as BotContract.BotColor } : {}),
  }
  return { data: dto(f) }
})

mock('DELETE', 'bots/:id', ({ params }) => {
  const f = fixtureOf(params.id!)
  if (!f) return notFound()
  if (f.bot.kind === 'push') return error(403, 'DEFAULT_BOT_PROTECTED', 'the Push Bot cannot be deleted')
  botState.fixtures = botState.fixtures.filter((x) => x !== f)
  return undefined
})

const revokeSiteGrant = ({ params }: Pick<MockRequest, 'params'>) => {
  const f = fixtureOf(params.id!)
  const site = f?.detail.allowed?.find((s) => s.host === decodeURIComponent(params.host!))
  if (!f || !site) return notFound()
  f.detail.allowed = f.detail.allowed!.filter((s) => s !== site)
  return undefined
}
mock('DELETE', 'bots/:id/site-grants/:host', revokeSiteGrant)
mock('DELETE', 'bots/:id/allowed-sites/:host', revokeSiteGrant)

mock('POST', 'bots/:id/read', ({ params }) => {
  const f = fixtureOf(params.id!)
  if (!f) return notFound()
  const readAt = new Date().toISOString()
  f.readAt = readAt
  f.unread = undefined
  return { data: { readAt } }
})

mock('DELETE', 'bots/:id/transcript', ({ params }) => {
  const f = fixtureOf(params.id!)
  if (!f) return notFound()
  emptyBot(params.id!)
  return undefined
})
