import { ACCOUNT_COPY, AGO_COPY, APPLY_COPY, DOC_AI_MADE, HEADER_PILL_COPY, MENTION_EMPTY, NEW_MESSAGES, USAGE_COPY } from '../constants'
import { botSpokenName } from './bot-copy'

export const percentText = (n: number) => `${n}%`

export const usageLineText = (n: number) => `${ACCOUNT_COPY.usagePrefix} ${percentText(n)}`

export const tenureText = (years: number | null | undefined) => (years != null ? `${years}${ACCOUNT_COPY.tenureUnit}` : ACCOUNT_COPY.tenure)

export const usagePlanText = (plan: string | undefined) => `${plan ?? ''} · ${USAGE_COPY.thisMonth}`

export const refillText = (day: string) => `${day}${USAGE_COPY.refillSuffix}`

export const monthDayText = (iso?: string) => {
  const at = iso ? new Date(iso) : null
  return at && !Number.isNaN(at.getTime()) ? `${at.getMonth() + 1}${AGO_COPY.month} ${at.getDate()}${AGO_COPY.day}` : null
}

export const mentionEmptyText = (query: string) => `${MENTION_EMPTY.open}${query}${MENTION_EMPTY.close}`

export const newMessagesText = (count: number) => `${NEW_MESSAGES.prefix} ${count}${NEW_MESSAGES.unit}`

export const mentionRowLabel = (group: string, title: string) => `${group}, ${title}`

export const docAiSub = (ago: string) => `${DOC_AI_MADE} · ${ago}`

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export const linkMentionSub = (kindLabel: string, url: string) => `${kindLabel} · ${bareUrl(url)}`

export const applyText = (company?: string) => (company ? `${company}${APPLY_COPY.to}` : APPLY_COPY.plain)

export const profileLabel = (name: string) => `${botSpokenName(name)} ${HEADER_PILL_COPY.profileSuffix}`
