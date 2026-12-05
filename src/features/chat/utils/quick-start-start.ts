import type { ChatIntent } from '@push/api-client'
import { CALENDAR_ASKS, QS_PROMPT as P, QUICK_STARTS, WEEK_ASK } from '../constants'
import type { QsInput, QuickStart, QuickStartOpen, QuickStartStart } from '../types'

const opened = (title: string, message: string, intent: ChatIntent, documentId?: string): QuickStartOpen => ({
  title,
  message,
  intent,
  ...(documentId ? { context: { documentId } } : {}),
})

const one = (i: QsInput) => i.picked[0]

const URL_LIKE = /^https?:\/\/\S+\.\S+/

const host = (url: string) => url.replace(/^https?:\/\//, '').split(/[/?#]/)[0] ?? url

const calendarAsk = (task: string, events: number): readonly [string, string] =>
  CALENDAR_ASKS[task] ?? [WEEK_ASK.title, events ? WEEK_ASK.count(events) : WEEK_ASK.plain]

const customTopic = (i: QsInput) => i.custom.trim() || one(i)?.title

const STARTS: Record<string, QuickStartStart> = {
  link: (i) => (URL_LIKE.test(i.url.trim()) ? opened(P.linkTitle(host(i.url)), P.link(i.url.trim(), i.doc), 'match_posting', i.documentId) : null),
  match: (i) =>
    i.chips.length ? opened(P.matchTitle, P.match(i.chips.join(' · '), !!i.option), 'find_postings', i.documentId) : null,
  gap: (i) => one(i) && opened(P.gapTitle(one(i)!.over), P.gap(one(i)!.over, one(i)!.title), 'gaps', i.documentId),
  fit: (i) => one(i) && opened(P.fitTitle(one(i)!.over), P.fit(one(i)!.over, one(i)!.title), 'fit', i.documentId),
  boost: (i) => {
    const job = one(i)
    return job && i.doc ? opened(P.boostTitle(job.over), P.boost(job.over, job.title, i.doc), 'boost', i.documentId) : null
  },
  deadline: () => opened(P.deadlineTitle, P.deadlineAsk, 'deadline_postings'),
  status: (i) => (i.picked.length ? opened(P.statusTitle, P.status(i.picked.map((p) => p.over).join(', ')), 'applications') : null),
  calendar: (i) => {
    const [title, ask] = calendarAsk(i.task, i.picked.length)
    return opened(title, `${i.task}: ${ask}`, 'calendar')
  },
  hub: (i) => (i.picked.length ? opened(P.hubTitle, P.hub(i.picked.map((p) => p.title).join(', ')), 'hub_profile', i.documentId) : null),
  exp: (i) => {
    const topic = customTopic(i)
    return topic ? opened(P.expTitle(topic), P.exp(topic), 'experience', i.documentId) : null
  },
  reply: (i) => one(i) && opened(P.replyTitle(one(i)!.title), P.reply(one(i)!.title, one(i)!.body), 'offer_reply'),
  coffee: (i) => one(i) && opened(P.coffeeTitle(one(i)!.title), P.coffee(one(i)!.title), 'coffee_chat'),
  post: (i) => {
    const topic = customTopic(i)
    return topic ? opened(topic, P.post(topic), 'career_post') : null
  },
}

export const startQuickStart = (qs: Pick<QuickStart, 'key'>, input: QsInput) => STARTS[qs.key]?.(input)

export const quickStartOf = (key: string) => QUICK_STARTS.find((item) => item.key === key)

export const findQuickStart = (key: string) => QUICK_STARTS.find((item) => item.key === key && !item.instant) ?? null
