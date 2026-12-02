import type { Offer } from '@push/api-client'
import type { OfferBox, OfferPerson } from '../types'

export const counterpart = (o: Offer, box: OfferBox): OfferPerson =>
  box === 'received' ? o.sender : o.recipient
