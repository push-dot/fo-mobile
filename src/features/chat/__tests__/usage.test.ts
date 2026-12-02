import { describe, expect, it } from 'vitest'
import { BOT_COPY, ERROR_TEXT, FIND_COPY, HEADER_MENU, HEADER_MENU_COPY, MATERIAL_PICKER_COPY, MEMORIES_COPY, PLAN_REQUIRED_COPY, USAGE_TITLE } from '../constants'
import { askPlaceholder, botSpokenName, composerPlaceholder, onboardingGreeting, threadGreeting } from '../utils/bot-copy'
import { withMaterial } from '../utils/draft'
import { botHeaderMenu, clearChatConfirm, deleteBotConfirm } from '../utils/header-menu'
import { isDrawn, threadRows } from '../utils/thread-rows'
import { isUsageExhausted, planRequired } from '../utils/usage'
import type { ChatItem } from '../types'
import { USAGE_TEXT } from './constants'
import type { IdRow } from './types'

describe('usage exhausted copy', () => {
  it('drops top-up, an AI key, and a yearly discount', () => {
    const text = JSON.stringify(ERROR_TEXT)
    expect(text).not.toContain(USAGE_TEXT.topUp)
    expect(text).not.toContain(USAGE_TEXT.connectAiKey)
    expect(text).not.toContain(USAGE_TEXT.yearlyDiscount)
    expect(text).not.toContain(USAGE_TEXT.plan)
  })

  it('treats the credit errors as usage, and nothing else', () => {
    expect(isUsageExhausted('FEATURE_DISABLED')).toBe(true)
    expect(isUsageExhausted('INSUFFICIENT_CREDITS')).toBe(true)
    expect(isUsageExhausted('PLAN_REQUIRED')).toBe(false)
    expect(isUsageExhausted('CONSENT_REQUIRED')).toBe(false)
  })
})

describe('composerPlaceholder', () => {
  it('asks the named bot in every state of the box', () => {
    expect(composerPlaceholder(USAGE_TEXT.moapay)).toBe(USAGE_TEXT.askMoapayBot)
    expect(composerPlaceholder('Push Bot')).toBe(USAGE_TEXT.askPushBot)
    expect(composerPlaceholder()).toBe(USAGE_TEXT.askBot)
    expect(composerPlaceholder(USAGE_TEXT.moapay, undefined, true)).toBe(BOT_COPY.working)
  })

  it('asks what to do with the attached material', () => {
    expect(composerPlaceholder(USAGE_TEXT.moapay, 'document')).toBe(USAGE_TEXT.whatWithDoc)
    expect(composerPlaceholder(USAGE_TEXT.moapay, 'posting')).toBe(USAGE_TEXT.whatWithPosting)
    expect(composerPlaceholder(USAGE_TEXT.moapay, 'link')).toBe(USAGE_TEXT.whatWithLink)
    expect(composerPlaceholder(USAGE_TEXT.moapay, 'file')).toBe(USAGE_TEXT.whatWithDoc)
  })

  it('never asks to upgrade on PLAN_REQUIRED while payments are closed or the account is unknown', () => {
    expect(planRequired('FREE', true)).toBe(ERROR_TEXT.PLAN_REQUIRED)
    expect(planRequired('FREE', false)).toBe(PLAN_REQUIRED_COPY.bare)
    expect(planRequired(undefined, false)).toBe(PLAN_REQUIRED_COPY.bare)
  })
})

describe('bot header and onboarding', () => {
  it('names a company with Bot and leaves Push Bot alone', () => {
    expect(botSpokenName(USAGE_TEXT.moapay)).toBe(USAGE_TEXT.moapayBot)
    expect(botSpokenName('Push Bot')).toBe('Push Bot')
    expect(askPlaceholder(USAGE_TEXT.moapay)).toBe(USAGE_TEXT.askMoapayBot)
  })

  it('follows the bot kind', () => {
    expect(botHeaderMenu('company').map((item) => item.label)).toEqual([HEADER_MENU.profile.label, FIND_COPY.label, HEADER_MENU.delete.label])
    expect(botHeaderMenu('push').map((item) => item.label)).toEqual([HEADER_MENU.profile.label, FIND_COPY.label, HEADER_MENU.clear.label])
    expect(botHeaderMenu('company').map((item) => item.systemImage)).toEqual(['person', 'magnifyingglass', 'trash'])
    expect(botHeaderMenu('company').map((item) => item.icon)).toEqual(['user', 'search', 'delete'])
  })

  it('uses the drawn confirm and greeting lines', () => {
    expect(clearChatConfirm()).toEqual({
      title: HEADER_MENU_COPY.clear.title,
      body: HEADER_MENU_COPY.clear.body,
      cancel: MEMORIES_COPY.cancel,
      confirm: MEMORIES_COPY.remove,
    })
    expect(deleteBotConfirm(USAGE_TEXT.moapay).title).toBe(USAGE_TEXT.deleteMoapayBot)
    expect(deleteBotConfirm(USAGE_TEXT.moapay).confirm).toBe(HEADER_MENU.delete.label)
    expect(onboardingGreeting('company', USAGE_TEXT.moapay, USAGE_TEXT.backendEngineer)).toBe(USAGE_TEXT.moapayGreetingAsk)
    expect(onboardingGreeting('push', 'Push Bot')).toBe(BOT_COPY.pushGreeting)
  })

  it('keeps the company greeting above the thread as the board draws it', () => {
    expect(threadGreeting(USAGE_TEXT.moapay, USAGE_TEXT.backendEngineer)).toBe(USAGE_TEXT.moapayGreetingCompany)
    expect(threadGreeting(USAGE_TEXT.moapay)).toBe(USAGE_TEXT.moapayGreeting)
  })

  it('appends material text onto one draft', () => {
    const next = withMaterial({ a: { text: USAGE_TEXT.hello, chip: USAGE_TEXT.resume }, b: { text: USAGE_TEXT.otherBot } }, 'a', USAGE_TEXT.posting, { text: '' })
    expect(next.a).toEqual({ text: USAGE_TEXT.helloPosting, chip: USAGE_TEXT.resume })
    expect(next.b).toEqual({ text: USAGE_TEXT.otherBot })
    expect(withMaterial({}, 'b', MATERIAL_PICKER_COPY.linkLabel, { text: '' }).b?.text).toBe(MATERIAL_PICKER_COPY.linkLabel)
  })
})

describe('isDrawn', () => {
  it('lists only the lines the room draws, so no hidden cell adds an 18 gap (ChatPh2, ChatPh3Boost, ChatPh3Review)', () => {
    const items: ChatItem[] = [
      { type: 'user', id: 'u', text: USAGE_TEXT.yes },
      { type: 'think', id: 't', seconds: 2 },
      { type: 'tool', id: 'tool', action: USAGE_TEXT.readPosting, state: 'ok' },
      { type: 'worked', id: 'w', seconds: 3 },
      { type: 'error', id: 'e1', text: USAGE_TITLE, code: 'INSUFFICIENT_CREDITS' },
      { type: 'error', id: 'e2', text: USAGE_TEXT.failed, code: 'UNKNOWN' },
      { type: 'agentText', id: 'a', text: USAGE_TEXT.ok },
    ]
    expect(items.filter(isDrawn).map((i) => i.id)).toEqual(['u', 'e2', 'a'])
  })

  it('lists a failed step that says why, the red line under the user line (ChatErrors)', () => {
    const failed: ChatItem = { type: 'tool', id: 'jd', action: USAGE_TEXT.readPosting, state: 'err', error: USAGE_TEXT.requirementsLoginNeeded }
    const silent: ChatItem = { type: 'tool', id: 'x', action: USAGE_TEXT.readPosting, state: 'err' }
    expect([failed, silent].filter(isDrawn).map((i) => i.id)).toEqual(['jd'])
  })
})

describe('threadRows', () => {
  const user: ChatItem = { type: 'user', id: 'u', text: USAGE_TEXT.yesWrite }
  const todo: ChatItem = { type: 'surface', id: 'todo', kind: 'todo', messages: [] }
  const tool: ChatItem = { type: 'tool', id: 'tool', action: USAGE_TEXT.writeResume, state: 'run' }
  const paper: ChatItem = { type: 'surface', id: 'p', kind: 'paper', messages: [] }
  const ids = (rows: IdRow[]) => rows.map((r) => r.id)

  it('puts the running line under the draft being written (ChatPh3)', () => {
    expect(ids(threadRows([user, todo, tool, paper], true))).toEqual(['u', 'todo', 'p', 'running'])
  })

  it('draws the line under the last line when no draft is being written (ChatBotStatusWork, Think, Queue)', () => {
    expect(ids(threadRows([user], true))).toEqual(['u', 'running'])
    expect(ids(threadRows([user, todo], true))).toEqual(['u', 'todo', 'running'])
    expect(ids(threadRows([user, todo, tool], true))).toEqual(['u', 'todo', 'running'])
  })

  it('draws no line when the run is not working', () => {
    expect(ids(threadRows([user], false))).toEqual(['u'])
  })

  it('draws a finished draft as it is, with no line', () => {
    expect(ids(threadRows([user, todo, paper], false))).toEqual(['u', 'todo', 'p'])
  })
})
