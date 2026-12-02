import { describe, expect, it } from 'vitest'
import { CREDIT_BANNER_COPY, UPLOAD_ERROR_CODE } from '../constants'
import { bannerText, creditBanner, turnFailed, headerLightOf, unseenBotMessages } from '../utils/header-state'
import type { ChatItem } from '../types'
import { HEADER_STATE_TEXT } from './constants'

describe('headerLightOf', () => {
  it('shows nothing, green for unseen bot lines, and red once credits run out', () => {
    expect(headerLightOf({ creditsOut: false, unseenBotMessages: 0 })).toBe('none')
    expect(headerLightOf({ creditsOut: false, unseenBotMessages: 2 })).toBe('new')
    expect(headerLightOf({ creditsOut: false, unseenBotMessages: 0, attention: true })).toBe('error')
    expect(headerLightOf({ creditsOut: true, unseenBotMessages: 0, attention: true })).toBe('limit')
    expect(headerLightOf({ creditsOut: true, unseenBotMessages: 0 })).toBe('limit')
  })

  it('turns red when the last run failed, and clears once the thread moves on', () => {
    expect(headerLightOf({ creditsOut: false, unseenBotMessages: 0, failed: true })).toBe('error')
    expect(headerLightOf({ creditsOut: false, unseenBotMessages: 2, failed: true })).toBe('error')
    expect(turnFailed([{ type: 'user', id: 'u', text: 'x' }, { type: 'error', id: 'e', text: 'x' }])).toBe(true)
    expect(turnFailed([{ type: 'error', id: 'e', text: 'x' }, { type: 'user', id: 'u', text: 'x' }])).toBe(false)
    expect(turnFailed([])).toBe(false)
    expect(turnFailed([{ type: 'user', id: 'u', text: 'x' }, { type: 'error', id: 'e', text: 'x', code: 'QUEUE_BUSY' }])).toBe(false)
    expect(turnFailed([{ type: 'user', id: 'u', text: 'x' }, { type: 'error', id: 'e', text: 'x', code: UPLOAD_ERROR_CODE }])).toBe(false)
  })

  it('turns red for any failure bubble of the turn, even when the thread goes on after it (ChatErrors, ChatVerifyFail)', () => {
    const user: ChatItem = { type: 'user', id: 'u', text: 'x' }
    const stepFailed: ChatItem = { type: 'tool', id: 't', action: HEADER_STATE_TEXT.readPosting, state: 'err', error: HEADER_STATE_TEXT.requirementsUnread }
    const said: ChatItem = { type: 'agentText', id: 'a', text: HEADER_STATE_TEXT.continueWithRest }
    expect(turnFailed([user, stepFailed, said])).toBe(true)
    expect(turnFailed([user, { type: 'notice', id: 'n', notice: { kind: 'failed', text: HEADER_STATE_TEXT.directionCheckFailed } }, said])).toBe(true)
    expect(turnFailed([user, { type: 'notice', id: 'n', notice: { kind: 'error', code: 'X', reason: null } }])).toBe(true)
    expect(turnFailed([stepFailed, user, said])).toBe(false)
    expect(turnFailed([user, { type: 'notice', id: 'n', notice: { kind: 'stopped', resumable: true } }])).toBe(false)
    expect(turnFailed([user, { type: 'tool', id: 't', action: HEADER_STATE_TEXT.readPosting, state: 'ok' }])).toBe(false)
  })

  it('lets red win over green', () => {
    expect(headerLightOf({ creditsOut: true, unseenBotMessages: 3 })).toBe('limit')
  })
})

describe('creditBanner', () => {
  const refillAt = new Date(2026, 11, 1)

  it('shows the line without a button before the account loads', () => {
    expect(creditBanner({ plan: undefined, refillAt, paymentsEnabled: true })).toEqual({ lines: [CREDIT_BANNER_COPY.spent], action: null })
  })

  it('tells FREE and PRO when the allowance returns and offers the plan page', () => {
    for (const plan of ['FREE', 'PRO'] as const) {
      expect(creditBanner({ plan, refillAt, paymentsEnabled: true })).toEqual({ lines: [CREDIT_BANNER_COPY.spent, HEADER_STATE_TEXT.refillsDec1], action: 'plan' })
    }
  })

  it('leaves the refill sentence out when the server sends no date', () => {
    expect(creditBanner({ plan: 'FREE', refillAt: null, paymentsEnabled: true })).toEqual({ lines: [CREDIT_BANNER_COPY.spent], action: 'plan' })
  })

  it('offers ULTRA a credit purchase', () => {
    expect(creditBanner({ plan: 'ULTRA', refillAt, paymentsEnabled: true })).toEqual({
      lines: [CREDIT_BANNER_COPY.spent],
      action: 'credits',
    })
  })

  it('puts each sentence on its own line so the date never breaks', () => {
    expect(bannerText(creditBanner({ plan: 'FREE', refillAt, paymentsEnabled: true })!)).toBe(HEADER_STATE_TEXT.usageExhausted)
  })

  it('offers no button while payments are closed', () => {
    expect(creditBanner({ plan: 'ULTRA', refillAt, paymentsEnabled: false })?.action).toBeNull()
    expect(creditBanner({ plan: 'PRO', refillAt, paymentsEnabled: false })?.action).toBeNull()
  })
})

describe('unseenBotMessages', () => {
  const items: ChatItem[] = [
    { type: 'user', id: 'u1', text: HEADER_STATE_TEXT.hello },
    { type: 'agentText', id: 'a1', text: HEADER_STATE_TEXT.yes },
    { type: 'worked', id: 'w1', seconds: 2 },
    { type: 'agentText', id: 'a2', text: HEADER_STATE_TEXT.done },
  ]

  it('counts only bot lines after the last time the reader was at the bottom', () => {
    expect(unseenBotMessages(items, 'a2')).toBe(0)
    expect(unseenBotMessages(items, 'a1')).toBe(1)
    expect(unseenBotMessages(items, undefined)).toBe(2)
  })

  it('does not count older turns paged in at the front', () => {
    const older: ChatItem[] = [
      { type: 'user', id: 'u0', text: HEADER_STATE_TEXT.before },
      { type: 'agentText', id: 'a0', text: HEADER_STATE_TEXT.then },
    ]
    expect(unseenBotMessages([...older, ...items], 'a2')).toBe(0)
  })

  it('counts nothing when the seen line is gone', () => {
    expect(unseenBotMessages(items, 'gone')).toBe(0)
  })
})
