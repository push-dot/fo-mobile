import type { OfferStatusRef } from '../types'

export const offerOpensThread = (o: OfferStatusRef) => o.status === 'ACCEPTED'
