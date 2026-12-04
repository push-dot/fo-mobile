import type { OfferBox, OfferListResult, OfferStatusRef } from '../types'
import { MY_TEXT as T } from '../constants'

export const offerDeclineBody = (sender: string) => T.declineBody(sender)
export const offerReplyPlaceholder = (name: string) => T.replyPlaceholder(name)
export const archivedRowLabel = (label: string, count: number) => `${label} ${T.count(count)}`
export const countLabel = (count: number) => T.count(count)
export const offerTabLabel = (label: string, count: number) => `${label} ${count}`
export const offerPendingReply = (o: OfferStatusRef, box: OfferBox) => box === 'received' && (o.status === 'SENT' || o.status === 'READ')
export const offerListTotal = (r: OfferListResult) => r.data?.page.total ?? r.data?.data.length ?? 0
