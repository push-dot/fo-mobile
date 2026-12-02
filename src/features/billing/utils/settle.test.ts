import { TEST_COPY } from '../__tests__/constants'
import { ApiError } from '@push/api-client'
import { describe, expect, it } from 'vitest'
import { IAP_ALREADY_OWNED_MESSAGE, IAP_FAILED_MESSAGE, IAP_OTHER_ACCOUNT_MESSAGE, IAP_PRODUCT_PRO, IAP_PRODUCT_ULTRA, PAYMENTS_CLOSED_MESSAGE } from '../constants'
import { androidOfferToken, outcomeFromCode, paymentsOpen, verifyFailedMessage } from './settle'

describe('outcomeFromCode', () => {
  it('stays quiet when the person cancels', () => {
    expect(outcomeFromCode('user-cancelled')).toEqual({ kind: 'cancelled' })
    expect(outcomeFromCode('E_USER_CANCELED')).toEqual({ kind: 'cancelled' })
  })

  it('stays quiet while a payment waits for approval', () => {
    expect(outcomeFromCode('deferred-payment')).toEqual({ kind: 'cancelled' })
    expect(outcomeFromCode('pending')).toEqual({ kind: 'cancelled' })
  })

  it('names an already owned plan', () => {
    expect(outcomeFromCode('already-owned')).toEqual({ kind: 'already-owned', message: IAP_ALREADY_OWNED_MESSAGE })
  })

  it('uses the failed payment copy for every other store error', () => {
    expect(outcomeFromCode('network-error')).toEqual({ kind: 'failed', message: IAP_FAILED_MESSAGE })
    expect(outcomeFromCode(undefined)).toEqual({ kind: 'failed', message: IAP_FAILED_MESSAGE })
  })
})

describe('androidOfferToken', () => {
  it('reads the play offer token for the selected plan', () => {
    expect(androidOfferToken([{ id: IAP_PRODUCT_ULTRA, subscriptionOffers: [{ offerTokenAndroid: 'offer-1' }] }], IAP_PRODUCT_ULTRA)).toBe('offer-1')
    expect(androidOfferToken([{ id: IAP_PRODUCT_PRO, subscriptionOffers: [] }], IAP_PRODUCT_PRO)).toBeNull()
  })
})

describe('paymentsOpen', () => {
  it('closes buying when billing reports payments off', () => {
    expect(paymentsOpen({ paymentsEnabled: false })).toBe(false)
  })

  it('keeps buying open when billing allows it or predates the flag', () => {
    expect(paymentsOpen({ paymentsEnabled: true })).toBe(true)
    expect(paymentsOpen({})).toBe(true)
  })

  it('keeps buying closed until the account loads', () => {
    expect(paymentsOpen(undefined)).toBe(false)
  })
})

describe('verifyFailedMessage', () => {
  it('says payments are not available for 503 PAYMENTS_DISABLED', () => {
    expect(verifyFailedMessage(new ApiError('closed', 'PAYMENTS_DISABLED', 503))).toBe(PAYMENTS_CLOSED_MESSAGE)
    expect(PAYMENTS_CLOSED_MESSAGE).toBe(TEST_COPY.paymentsClosed)
  })

  it('says the subscription belongs to another account for 409 CONFLICT', () => {
    expect(verifyFailedMessage(new ApiError('taken', 'CONFLICT', 409))).toBe(IAP_OTHER_ACCOUNT_MESSAGE)
  })

  it('keeps the generic failure for anything else', () => {
    expect(verifyFailedMessage(new ApiError('subscribed', 'ALREADY_SUBSCRIBED', 409))).toBe(IAP_FAILED_MESSAGE)
    expect(verifyFailedMessage(new ApiError('boom', 'INTERNAL', 500))).toBe(IAP_FAILED_MESSAGE)
    expect(verifyFailedMessage(new Error('offline'))).toBe(IAP_FAILED_MESSAGE)
  })
})
