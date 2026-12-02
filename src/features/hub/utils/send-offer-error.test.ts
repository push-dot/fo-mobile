import { ApiError } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { sendOfferError } from './send-offer-error'
import { OFFER_COMPANY_NOT_VERIFIED, OFFER_ERRORS, OFFER_FAILED } from '../constants'

describe('sendOfferError', () => {
  it('says the person cannot be offered to when they blocked the viewer', () => {
    expect(sendOfferError(new ApiError('blocked', 'BLOCKED', 403))).toBe(
      OFFER_ERRORS.BLOCKED,
    )
  })

  it('says the person is not taking offers when the profile closed them', () => {
    expect(sendOfferError(new ApiError('profile is not accepting offers', 'FORBIDDEN', 403))).toBe(
      OFFER_ERRORS.FORBIDDEN,
    )
  })

  it('asks for company verification when the sender is not verified', () => {
    expect(sendOfferError(new ApiError('unverified', 'COMPANY_NOT_VERIFIED', 403))).toBe(OFFER_COMPANY_NOT_VERIFIED)
  })

  it('keeps the other messages', () => {
    expect(sendOfferError(new ApiError('dup', 'CONFLICT', 409))).toBe(OFFER_ERRORS.CONFLICT)
    expect(sendOfferError(new Error('x'))).toBe(OFFER_FAILED)
  })
})
