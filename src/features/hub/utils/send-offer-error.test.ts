import { ApiError } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { sendOfferError } from './send-offer-error'

describe('sendOfferError', () => {
  it('says the person cannot be offered to when they blocked the viewer', () => {
    expect(sendOfferError(new ApiError('blocked', 'BLOCKED', 403))).toBe(
      '지금은 이 사람에게 제안을 보낼 수 없어요.',
    )
  })

  it('says the person is not taking offers when the profile closed them', () => {
    expect(sendOfferError(new ApiError('profile is not accepting offers', 'FORBIDDEN', 403))).toBe(
      '이 사람은 지금 제안을 받지 않아요.',
    )
  })

  it('asks for company verification when the sender is not verified', () => {
    expect(sendOfferError(new ApiError('unverified', 'COMPANY_NOT_VERIFIED', 403))).toBe('회사 인증을 해야 제안할 수 있어요.')
  })

  it('keeps the other messages', () => {
    expect(sendOfferError(new ApiError('dup', 'CONFLICT', 409))).toBe('이미 제안을 보냈어요.')
    expect(sendOfferError(new Error('x'))).toBe('제안을 보내지 못했어요. 잠시 후 다시 시도해 주세요.')
  })
})
