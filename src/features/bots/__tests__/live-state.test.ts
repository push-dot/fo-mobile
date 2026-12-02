import { TEST_COPY } from './constants'
import { describe, expect, it } from 'vitest'
import type { Bot, BotActivity, BotId, CardId, CompanyBot, LocalActivity, MascotState } from '../types'
import { BOT_TEXT, FAILED_LINE, LIVE_POLL_MS } from '../constants'
import { botRow, mascotStateOf, mergeFacts, pollIntervalOf } from '../utils/live-state'

const now = new Date(2026, 10, 9, 15, 0)
const minAgo = (m: number) => new Date(now.getTime() - m * 60_000)
const since = minAgo(2)

const ACTIVITY: Record<BotActivity['phase'], BotActivity> = {
  idle: { phase: 'idle' },
  queued: { phase: 'queued', since, ahead: 1 },
  thinking: { phase: 'thinking', since, label: null },
  working: { phase: 'working', since, label: TEST_COPY.editingCareer },
  waiting: { phase: 'waiting', since, for: 'confirm', cardId: 'card1' as CardId, cardTitle: TEST_COPY.applyToResume },
}

const bot = (over: Partial<CompanyBot> = {}): CompanyBot => ({
  id: 'b1' as BotId,
  kind: 'company',
  name: TEST_COPY.moapay,
  color: 'teal',
  postingId: 'p1',
  muted: false,
  revision: 1,
  lastActivityAt: minAgo(10),
  lastMessage: { preview: TEST_COPY.shortenedMotivation, fromBot: true },
  unread: false,
  activity: { phase: 'idle' },
  outcome: null,
  ...over,
})

describe('mascotStateOf', () => {
  const expected: [BotActivity['phase'], boolean, MascotState][] = [
    ['waiting', true, 'help'],
    ['waiting', false, 'help'],
    ['working', true, 'done'],
    ['thinking', true, 'done'],
    ['queued', true, 'done'],
    ['idle', true, 'done'],
    ['working', false, 'work'],
    ['thinking', false, 'think'],
    ['queued', false, 'think'],
    ['idle', false, 'idle'],
  ]

  it.each(expected)('%s with unread %s shows %s', (phase, unread, state) => {
    expect(mascotStateOf({ activity: ACTIVITY[phase], unread, outcome: null })).toBe(state)
  })
})

describe('mergeFacts', () => {
  it('takes the session stream over the list answer', () => {
    const local: LocalActivity = { streaming: ACTIVITY.working, reading: false }
    expect(mergeFacts(bot({ activity: ACTIVITY.queued }), local).activity).toBe(ACTIVITY.working)
  })

  it('takes the server answer when the session holds no stream', () => {
    expect(mergeFacts(bot({ activity: ACTIVITY.thinking }), { reading: false }).activity).toBe(ACTIVITY.thinking)
    expect(mergeFacts(bot({ activity: ACTIVITY.waiting }), undefined).activity).toBe(ACTIVITY.waiting)
  })

  it('reads nothing as unread while the user is in the chat', () => {
    expect(mergeFacts(bot({ unread: true }), { reading: true }).unread).toBe(false)
    expect(mergeFacts(bot({ unread: true }), { reading: false }).unread).toBe(true)
    expect(mergeFacts(bot({ unread: true }), undefined).unread).toBe(true)
  })
})

describe('pollIntervalOf', () => {
  const list = (...phases: BotActivity['phase'][]): Bot[] => phases.map((p, i) => bot({ id: `b${i}` as BotId, activity: ACTIVITY[p] }))

  it.each(['queued', 'thinking', 'working'] as const)('polls while the home is live and a bot is %s', (phase) => {
    expect(pollIntervalOf(list('idle', phase), true)).toBe(LIVE_POLL_MS)
  })

  it('does not poll for a bot that only waits for the user, for idle bots, or when the home is not live', () => {
    expect(pollIntervalOf(list('waiting', 'idle'), true)).toBe(false)
    expect(pollIntervalOf(list('working'), false)).toBe(false)
    expect(pollIntervalOf(undefined, true)).toBe(false)
  })
})

describe('botRow', () => {
  it.each([
    [bot({ activity: ACTIVITY.waiting }), TEST_COPY.applyToResume, 'help', TEST_COPY.tenMinutesAgo],
    [bot({ name: TEST_COPY.dotori, activity: ACTIVITY.working, lastActivityAt: minAgo(60) }), TEST_COPY.editingCareer, 'work', TEST_COPY.oneHourAgo],
    [bot({ name: TEST_COPY.padoAi, activity: { phase: 'thinking', since, label: TEST_COPY.readingRequirements }, lastActivityAt: minAgo(0) }), TEST_COPY.readingRequirements, 'think', BOT_TEXT.now],
    [bot({ name: TEST_COPY.nuriCloud, unread: true, lastMessage: { preview: TEST_COPY.coverLetterDraft, fromBot: true }, lastActivityAt: minAgo(26 * 60) }), TEST_COPY.coverLetterDraft, 'done', BOT_TEXT.yesterday],
    [bot({ name: TEST_COPY.hanbit, lastMessage: { preview: TEST_COPY.interviewQuestions, fromBot: true }, lastActivityAt: new Date(2026, 9, 28, 9) }), TEST_COPY.interviewQuestions, 'idle', TEST_COPY.oct28],
  ])('draws %#: line, mascot, and time', (b, line, mascot, time) => {
    const row = botRow(b, undefined, now)
    expect(row).toMatchObject({ line, mascot, time, unreadDot: mascot === 'done' })
  })

  it('keeps the posting line of a thinking bot that has no working sentence yet', () => {
    expect(botRow(bot({ activity: ACTIVITY.thinking }), undefined, now).line).toBe(TEST_COPY.shortenedMotivation)
  })

  it('is empty for a bot nobody has talked to, and shows the year of an older day', () => {
    const row = botRow(bot({ lastMessage: null, lastActivityAt: new Date(2025, 11, 3, 9) }), undefined, now)
    expect(row.line).toBe('')
    expect(row.time).toBe('2025. 12. 3.')
  })

  it('draws the Push Bot body and says the state that has no visible label', () => {
    const push: Bot = { ...bot({ unread: true }), kind: 'push', name: 'Push Bot' }
    expect(botRow(push, undefined, now)).toMatchObject({ color: 'push', accessibilityLabel: TEST_COPY.pushBotDoneUnreadLabel })
    expect(botRow(bot({ activity: ACTIVITY.waiting }), undefined, now).accessibilityLabel).toBe(TEST_COPY.moapayWaitingLabel)
  })

  it('reads a search hit the way it is drawn: the matched line replaces the last message', () => {
    const row = botRow(bot({ activity: ACTIVITY.waiting }), undefined, now, TEST_COPY.moapayBackendHit)
    expect(row.line).toBe(TEST_COPY.moapayBackendHit)
    expect(row.accessibilityLabel).toBe(TEST_COPY.moapaySearchHitLabel)
    expect(botRow(bot({ activity: ACTIVITY.waiting }), undefined, now, '').line).toBe(TEST_COPY.applyToResume)
  })

  it('follows this session over the list: a stream in progress and a chat open at its bottom', () => {
    const row = botRow(bot({ unread: true }), { streaming: ACTIVITY.working, reading: true }, now)
    expect(row).toMatchObject({ mascot: 'work', line: TEST_COPY.editingCareer, unreadDot: false })
  })
})

describe('botRow outcome (AgentHomeRowExpiredFailed)', () => {
  const ended = () => bot({ outcome: { kind: 'failed', at: minAgo(10) } })

  it('draws a failed run as needing a check with its retry line', () => {
    expect(botRow(ended(), undefined, now)).toMatchObject({
      mascot: 'help',
      line: FAILED_LINE,
      accessibilityLabel: TEST_COPY.moapayFailedLabel,
    })
  })

  it('lets this session\'s stream replace the outcome until the next fetch', () => {
    const row = botRow(ended(), { streaming: ACTIVITY.working, reading: false }, now)
    expect(row).toMatchObject({ mascot: 'work', line: TEST_COPY.editingCareer })
  })
})
