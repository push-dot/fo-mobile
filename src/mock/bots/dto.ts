import type { BotContract } from '@push/api-client'
import type { BotFixture, MockEndedOutcome, When } from '../types'

export const atOf = (when: When, now: Date) => (typeof when === 'number' ? new Date(now.getTime() - when * 60_000) : new Date(when))

const newest = <T>(items: T[], time: (item: T) => number) => items.reduce<T | undefined>((a, b) => (a === undefined || time(b) >= time(a) ? b : a), undefined)

export const openCardOf = (f: BotFixture, now: Date) =>
  newest(
    f.cards.filter((c) => c.status === 'PENDING' && (c.expiresAt === null || atOf(c.expiresAt, now) > now)),
    (c) => atOf(c.at, now).getTime(),
  )

export const botDtoOf = (f: BotFixture, now: Date, all: readonly BotFixture[] = [f]): BotContract.Bot => {
  const time = (w: When) => atOf(w, now).getTime()
  const card = openCardOf(f, now)
  const last = newest(f.messages, (m) => time(m.at))
  const said = Math.max(...f.messages.filter((m) => m.role === 'ASSISTANT').map((m) => time(m.at)), ...f.cards.map((c) => time(c.at)))
  const iso = (w: When) => atOf(w, now).toISOString()
  return {
    ...f.bot,
    createdAt: iso(f.bot.createdAt),
    lastActivityAt: new Date(Math.max(time(f.bot.createdAt), last ? time(last.at) : -Infinity, card ? time(card.at) : -Infinity)).toISOString(),
    lastMessage: last ? { preview: last.text.slice(0, 140), at: iso(last.at), fromBot: last.role === 'ASSISTANT' } : null,
    unread: f.unread ?? (Number.isFinite(said) && (f.readAt === null || said > time(f.readAt))),
    activity: activityOf(f, now, all),
    outcome: outcomeOf(f, now),
  }
}

const outcomeOf = (f: BotFixture, now: Date): BotContract.BotOutcome | null => {
  if (f.job || openCardOf(f, now)) return null
  const time = (w: When) => atOf(w, now).getTime()
  const ended: MockEndedOutcome[] = [
    ...f.cards.filter((c) => c.status === 'PENDING' && c.expiresAt !== null).map((c) => ({ kind: 'expired' as const, at: time(c.expiresAt!) })),
    ...(f.failedAt === undefined ? [] : [{ kind: 'failed' as const, at: time(f.failedAt) }]),
  ]
  const outcome = newest(ended, (e) => e.at)
  if (!outcome) return null
  const later = [...f.messages.map((m) => m.at), ...f.cards.map((c) => c.at)].some((w) => time(w) > outcome.at)
  return later ? null : { kind: outcome.kind, at: new Date(outcome.at).toISOString() }
}

const activityOf = (f: BotFixture, now: Date, all: readonly BotFixture[]): BotContract.BotActivity | null => {
  const card = openCardOf(f, now)
  if (card) {
    const expiresAt = card.expiresAt === null ? null : atOf(card.expiresAt, now).toISOString()
    return { phase: 'waiting', since: atOf(card.at, now).toISOString(), for: card.for, cardId: card.id, cardTitle: card.title, expiresAt }
  }
  const job = f.job
  if (!job) return null
  const since = atOf(job.at, now).toISOString()
  if (job.status === 'QUEUED') {
    const started = atOf(job.at, now).getTime()
    const ahead = all.filter((o) => o.job && o !== f && atOf(o.job.at, now).getTime() < started).length
    return { phase: 'queued', since, ahead }
  }
  const phase = [...job.statuses].reverse().find((s) => s.phase)
  if (phase?.phase === 'working') return { phase: 'working', since, label: phase.text }
  const label = [...job.statuses].reverse().find((s) => s.phase === 'working')?.text ?? null
  return { phase: 'thinking', since, label }
}


