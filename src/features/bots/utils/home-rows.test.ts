import { TEST_COPY } from '../__tests__/constants'
import { BOT_TEXT, HOME_MENU, UNMUTE_LABEL } from '../constants'
import { describe, expect, it } from 'vitest'
import type { Bot, BotId, CompanyBot } from '../types'
import { companyMenu, heroLabel, homeRowLabel, rowMotion, searchSections, splitHome } from './home-rows'

const company = (id: string, name: string, at: string): CompanyBot => ({
  id: id as BotId,
  kind: 'company',
  name,
  color: 'teal',
  postingId: null,
  muted: false,
  revision: 1,
  lastActivityAt: new Date(at),
  lastMessage: null,
  unread: false,
  activity: { phase: 'idle' },
  outcome: null,
})

const push = (at: string): Bot => ({
  id: 'push' as BotId,
  kind: 'push',
  name: 'Push Bot',
  muted: false,
  revision: 1,
  lastActivityAt: new Date(at),
  lastMessage: null,
  unread: true,
  activity: { phase: 'idle' },
  outcome: null,
})

describe('splitHome', () => {
  it('keeps the server order and does not sort by time', () => {
    const bots = [push('2026-11-01'), company('late', TEST_COPY.later, '2026-11-09'), company('early', TEST_COPY.earlier, '2026-10-01')]
    const home = splitHome([...bots].reverse())
    expect(home.push?.kind).toBe('push')
    expect(home.companies.map((b) => b.name)).toEqual([TEST_COPY.earlier, TEST_COPY.later])
  })
})

describe('homeRowLabel', () => {
  it('speaks the company row the way the board does, including the line and the time', () => {
    expect(homeRowLabel({ name: TEST_COPY.moapay, mascot: 'help', line: TEST_COPY.applyToResume, time: TEST_COPY.tenMinutesAgo })).toBe(
      TEST_COPY.moapayWaitingLabel,
    )
  })

  it('splits done and unread into two spoken parts', () => {
    expect(homeRowLabel({ name: TEST_COPY.nuriCloud, mascot: 'done', line: TEST_COPY.coverLetterDraft, time: TEST_COPY.yesterday })).toBe(
      TEST_COPY.nuriDoneUnreadLabel,
    )
  })
})

describe('heroLabel', () => {
  it('adds the unread clause only when Push Bot has new activity', () => {
    expect(heroLabel(true)).toBe(BOT_TEXT.heroUnread)
    expect(heroLabel(false)).toBe(BOT_TEXT.hero)
  })
})

describe('companyMenu', () => {
  it('lists the board actions and never offers delete on Push Bot', () => {
    expect(companyMenu('company', false).map((a) => a.key)).toEqual(['profile', 'find', 'read', 'mute', 'delete'])
    expect(companyMenu('company', false).map((a) => a.label)).toEqual(HOME_MENU.map((a) => a.label))
    expect(companyMenu('push', false).map((a) => a.key)).toEqual(['find', 'read'])
  })

  it('offers to turn alerts back on for a muted bot', () => {
    expect(companyMenu('company', true).find((a) => a.key === 'mute')?.label).toBe(UNMUTE_LABEL)
  })
})

describe('rowMotion', () => {
  it('holds a frame while off-screen and staggers every bot, idle included', () => {
    expect(rowMotion(2, true)).toEqual({ mode: 'frame3' })
    expect(rowMotion(0, false)).toEqual({ mode: 'animate', delayMs: 0 })
    expect(rowMotion(3, false)).toEqual({ mode: 'animate', delayMs: 480 })
  })
})

describe('searchSections', () => {
  it('names a section only when that side has hits', () => {
    expect(searchSections(1, 2)).toEqual({ bots: 'Bot 1', messages: TEST_COPY.conversationsTwo })
    expect(searchSections(0, 3)).toEqual({ messages: TEST_COPY.conversationsThree })
    expect(searchSections(0, 0)).toEqual({})
  })
})
