import type { AttachmentKind } from '@/features/bots'
import { BOT_COPY, BOT_NAME_SUFFIX, CHIP_NOUN } from '../constants'
import type { BotKind } from '../types'

export const botSpokenName = (name: string) => (BOT_NAME_SUFFIX.test(name) ? name : `${name} ${BOT_COPY.suffix}`)

export const askPlaceholder = (name: string) => BOT_COPY.ask(botSpokenName(name))

const companyGreeting = (name: string, postingTitle?: string | null) => BOT_COPY.companyGreeting(botSpokenName(name), postingTitle)

const GREETING: Record<BotKind, (name: string, postingTitle?: string | null) => string> = {
  push: () => BOT_COPY.pushGreeting,
  company: companyGreeting,
}

export const onboardingGreeting = (kind: BotKind, name: string, postingTitle?: string | null) => GREETING[kind](name, postingTitle)

export const threadGreeting = (name: string, postingTitle?: string | null) => BOT_COPY.threadGreeting(botSpokenName(name), postingTitle)

export const composerPlaceholder = (name?: string, chipKind?: AttachmentKind, androidWorking = false) =>
  chipKind ? BOT_COPY.chip(CHIP_NOUN[chipKind]) : androidWorking ? BOT_COPY.working : askPlaceholder(name ?? BOT_COPY.suffix)
