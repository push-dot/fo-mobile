import { ApiError } from '@push/api-client'
import { OFFER_ERRORS, OFFER_FAILED } from '../constants'

export const sendOfferError = (e: unknown) => (e instanceof ApiError && Object.hasOwn(OFFER_ERRORS, e.code) ? OFFER_ERRORS[e.code as keyof typeof OFFER_ERRORS] : OFFER_FAILED)
