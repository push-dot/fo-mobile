import { ApiError } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { composerClosed, failedLine, failedSend } from './offer-send'
import { TEST_COPY } from '../__tests__/constants'
import { OFFER_BLOCKED_TITLE, OFFER_FAIL_TITLE } from '../constants'

const blocked = new ApiError('this user is not accepting messages from you', 'BLOCKED', 403)
const server = new ApiError('boom', 'INTERNAL', 500)

describe('a message that fails to send', () => {
  it('keeps the retry icon and the composer when the server just failed', () => {
    const f = failedSend(TEST_COPY.hello, server, 'k')
    expect(failedLine(f)).toEqual({ title: OFFER_FAIL_TITLE, retry: true })
    expect(composerClosed([f])).toBe(false)
    expect(composerClosed([failedSend('x', new Error('offline'), 'k')])).toBe(false)
  })

  it('drops the retry icon and closes the composer when the other person blocked the viewer', () => {
    const f = failedSend(TEST_COPY.hello, blocked, 'k')
    expect(failedLine(f)).toEqual({ title: OFFER_BLOCKED_TITLE, retry: false })
    expect(composerClosed([failedSend('a', server, 'k'), f])).toBe(true)
  })

  it('closes the composer before any send when push-be says the offer takes no messages', () => {
    expect(composerClosed([], false)).toBe(true)
    expect(composerClosed([], true)).toBe(false)
    expect(composerClosed([])).toBe(false)
  })
})
