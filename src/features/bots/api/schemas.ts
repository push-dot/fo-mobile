import type { BotContract, ListEnvelope, Posting } from '@push/api-client'
import type { AllowedSite, Bot, BotActivity, BotOutcome, BotId, BotProfile, BotRef, BotSchedule, BotSearch, CardId, CompanyBot, LinkCheck, PostingPick, PostingRow, PostingSummary } from '../types'
import { postingMeta } from '../utils/create-form'
import { colorOf, dateOf, dayOf } from '../utils/wire'

export const toBotRef = (ref: BotContract.BotRef): BotRef => ({
  id: ref.id as BotId,
  kind: ref.kind,
  name: ref.displayName,
  color: ref.kind === 'push' ? null : colorOf(ref.color),
})

export const postingRowOf = (posting: PostingSummary): PostingRow => ({
  postingId: posting.id,
  company: posting.company,
  title: posting.title,
  meta: postingMeta({ deadline: dayOf(posting.deadline), careerMin: posting.careerMin, careerMax: posting.careerMax }),
})

export const postingPickOf = (posting: Pick<Posting, 'id' | 'company' | 'title'>): PostingPick => ({
  postingId: posting.id,
  company: posting.company,
  title: posting.title,
})

export const toPostingRows = (list: ListEnvelope<Posting>): PostingRow[] => list.data.map(postingRowOf)

const activityOf = (a: BotContract.BotActivity | null): BotActivity | null => {
  if (a === null) return { phase: 'idle' }
  const since = dateOf(a.since)
  if (!since) return null
  switch (a.phase) {
    case 'queued':
      return { phase: 'queued', since, ahead: a.ahead }
    case 'thinking':
      return { phase: 'thinking', since, label: a.label }
    case 'working':
      return { phase: 'working', since, label: a.label }
    case 'waiting':
      return { phase: 'waiting', since, for: a.for, cardId: a.cardId as CardId, cardTitle: a.cardTitle }
  }
}

const outcomeOf = (o: BotContract.BotOutcome | null): BotOutcome | null | undefined => {
  if (o === null || o.kind !== 'failed') return null
  const at = dateOf(o.at)
  return at ? { kind: 'failed', at } : undefined
}

export const toBot = (dto: BotContract.Bot): Bot | null => {
  const lastActivityAt = dateOf(dto.lastActivityAt)
  const activity = activityOf(dto.activity)
  const outcome = outcomeOf(dto.outcome)
  if (!lastActivityAt || !activity || outcome === undefined) return null
  const common = {
    id: dto.id as BotId,
    name: dto.displayName,
    muted: dto.notificationsMuted,
    revision: dto.revision,
    lastActivityAt,
    lastMessage: dto.lastMessage && { preview: dto.lastMessage.preview, fromBot: dto.lastMessage.fromBot },
    unread: dto.unread,
    activity,
    outcome,
  }
  return dto.kind === 'push' ? { ...common, kind: 'push' } : { ...common, kind: 'company', color: colorOf(dto.color), postingId: dto.postingId }
}

export const toBots = (dtos: readonly BotContract.Bot[]): Bot[] => dtos.flatMap((dto) => toBot(dto) ?? [])

const must = <T>(value: T | null, what: string): T => {
  if (value === null) throw new Error(`unreadable ${what}`)
  return value
}

export const toCompanyBot = (dto: BotContract.Bot): CompanyBot => {
  const bot = must(toBot(dto), 'bot')
  if (bot.kind !== 'company') throw new Error('expected a company bot')
  return bot
}

export const toOneBot = (dto: BotContract.Bot): Bot => must(toBot(dto), 'bot')

export const toBotProfile = (dto: BotContract.BotDetail): BotProfile => ({
  bot: toOneBot(dto),
  posting: dto.posting && { id: dto.posting.id, title: dto.posting.title, deadline: dayOf(dto.posting.deadline), closed: dto.posting.closed },
  fitScore: dto.fit?.score ?? null,
  materialCount: dto.materialCount ?? null,
  allowedSites: dto.allowedSites?.flatMap((s) => {
    const allowedAt = dateOf(s.allowedAt)
    const kind: AllowedSite['kind'] = s.kind === 'posting' || s.kind === 'company' ? s.kind : 'other'
    return allowedAt ? [{ id: s.id, host: s.host, allowedAt, kind }] : []
  }) ?? null,
})

export const toLinkCheck = (dto: BotContract.LinkPreview): LinkCheck =>
  dto.status === 'found' ? { ...dto, deadline: dayOf(dto.deadline) } : { status: 'not_a_posting' }

export const toBotSearch = (dto: BotContract.BotSearch): BotSearch => ({
  bots: dto.bots.flatMap((row) => {
    const bot = toBot(row)
    return bot ? [{ bot, line: row.line }] : []
  }),
  botTotal: dto.botTotal,
  messages: dto.messages.flatMap((m) => {
    const at = dateOf(m.at)
    return at ? [{ bot: toBotRef(m.bot), messageId: m.messageId, at, fromBot: m.role === 'ASSISTANT', snippet: m.snippet }] : []
  }),
  messageTotal: dto.messageTotal,
})

export const toBotSchedule = (dto: BotContract.BotSchedule): BotSchedule => ({
  id: dto.id,
  prompt: dto.prompt,
  cadence: dto.cadence,
  hour: dto.hour,
  weekday: dto.weekday,
  enabled: dto.enabled,
  lastError: dto.lastError,
})
