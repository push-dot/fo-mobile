import type { ChatIntent } from '@push/api-client'
import { CALENDAR_ASKS, QS_PROMPT as P, QUICK_STARTS, WEEK_ASK } from '../constants'
import type { QsInput, QuickStart, QuickStartOpen, QuickStartStart } from '../types'
import { eulReul } from './korean'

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
  CALENDAR_ASKS[task] ?? [WEEK_ASK.title, events ? `${WEEK_ASK.countPrefix} ${events}${WEEK_ASK.countSuffix}` : WEEK_ASK.plain]

const customTopic = (i: QsInput) => i.custom.trim() || one(i)?.title

const STARTS: Record<string, QuickStartStart> = {
  link: (i) => (URL_LIKE.test(i.url.trim()) ? opened(`${host(i.url)}${P.linkTitle}`, `${i.url.trim()}${P.linkMid}${eulReul(i.doc)}${P.linkTail}`, 'match_posting', i.documentId) : null),
  match: (i) =>
    i.chips.length ? opened(P.matchTitle, `${i.chips.join(' · ')}${P.matchTail}${i.option ? P.matchOption : ''}`, 'find_postings', i.documentId) : null,
  gap: (i) => one(i) && opened(`${one(i)!.over}${P.gapTitle}`, `${one(i)!.over} ${one(i)!.title}${P.gapTail}`, 'gaps', i.documentId),
  fit: (i) => one(i) && opened(`${one(i)!.over}${P.fitTitle}`, `${one(i)!.over} ${one(i)!.title}${P.fitTail}`, 'fit', i.documentId),
  boost: (i) => {
    const job = one(i)
    return job && i.doc ? opened(`${job.over}${P.boostTitle}`, `${job.over} ${job.title}${P.boostMid}${i.doc}${P.boostTail}`, 'boost', i.documentId) : null
  },
  deadline: () => opened(P.deadlineTitle, P.deadlineAsk, 'deadline_postings'),
  status: (i) => (i.picked.length ? opened(P.statusTitle, `${i.picked.map((p) => p.over).join(', ')}${P.statusTail}`, 'applications') : null),
  calendar: (i) => {
    const [title, ask] = calendarAsk(i.task, i.picked.length)
    return opened(title, `${i.task}: ${ask}`, 'calendar')
  },
  hub: (i) => (i.picked.length ? opened(P.hubTitle, `${P.hubHead}${eulReul(i.picked.map((p) => p.title).join(', '))}${P.hubTail}`, 'hub_profile', i.documentId) : null),
  exp: (i) => {
    const topic = customTopic(i)
    return topic ? opened(`${topic}${P.expTitle}`, `${topic}${P.expTail}`, 'experience', i.documentId) : null
  },
  reply: (i) => one(i) && opened(`${one(i)!.title}${P.replyTitle}`, `${one(i)!.title}${P.replyMid}${one(i)!.body}${P.replyTail}`, 'offer_reply'),
  coffee: (i) => one(i) && opened(`${one(i)!.title}${P.coffeeTitle}`, `${one(i)!.title}${P.coffeeTail}`, 'coffee_chat'),
  post: (i) => {
    const topic = customTopic(i)
    return topic ? opened(topic, `${P.postOpen}${topic}${P.postTail}`, 'career_post') : null
  },
}

export const startQuickStart = (qs: Pick<QuickStart, 'key'>, input: QsInput) => STARTS[qs.key]?.(input)

export const quickStartOf = (key: string) => QUICK_STARTS.find((item) => item.key === key)

export const findQuickStart = (key: string) => QUICK_STARTS.find((item) => item.key === key && !item.instant) ?? null
