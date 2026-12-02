import type { Offer } from '@push/api-client'
import { MY_TEXT as T } from '../constants'
import type { OfferBadge, OfferBox } from '../types'

export const offerBadge = (
  o: Pick<Offer, 'status'>,
  box: OfferBox,
): OfferBadge => {
  if (o.status === 'ACCEPTED') return { label: T.accepted, solid: true }
  if (o.status === 'DECLINED') return { label: T.declined, solid: false }
  if (box === 'received') return { label: T.newOffer, solid: false }
  return { label: o.status === 'READ' ? T.read : T.unread, solid: false }
}
