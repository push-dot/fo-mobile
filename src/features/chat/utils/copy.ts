import { formatMonthDay } from '@/shared/utils'
import { ACCOUNT_COPY, APPLY_COPY, DOC_AI_MADE, HEADER_PILL_COPY, MENTION_EMPTY, NEW_MESSAGES, USAGE_COPY } from '../constants'
import { botSpokenName } from './bot-copy'

export const percentText = (n: number) => `${n}%`

export const usageLineText = (n: number) => ACCOUNT_COPY.usage(percentText(n))

export const tenureText = (years: number | null | undefined) => (years != null ? ACCOUNT_COPY.tenureYears(years) : ACCOUNT_COPY.tenure)

export const usagePlanText = (plan: string | undefined) => `${plan ?? ''} · ${USAGE_COPY.thisMonth}`

export const refillText = (day: string) => USAGE_COPY.refill(day)

export const monthDayText = (iso?: string) => {
  const at = iso ? new Date(iso) : null
  return at && !Number.isNaN(at.getTime()) ? formatMonthDay(at) : null
}

export const mentionEmptyText = (query: string) => MENTION_EMPTY(query)

export const newMessagesText = (count: number) => NEW_MESSAGES(count)

export const mentionRowLabel = (group: string, title: string) => `${group}, ${title}`

export const docAiSub = (ago: string) => `${DOC_AI_MADE} · ${ago}`

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export const linkMentionSub = (kindLabel: string, url: string) => `${kindLabel} · ${bareUrl(url)}`

export const applyText = (company?: string) => (company ? APPLY_COPY.to(company) : APPLY_COPY.plain)

export const profileLabel = (name: string) => HEADER_PILL_COPY.profile(botSpokenName(name))
