import type { OfferBox, OfferListResult, OfferStatusRef } from '../types'
import { MY_TEXT as T } from '../constants'

export const offerDeclineBody = (sender: string) => `${sender}${T.nim}${T.declineBody}`
export const offerReplyPlaceholder = (name: string) => `${name}${T.nim}${T.replyPlaceholder}`
export const archivedRowLabel = (label: string, count: number) => `${label} ${count}${T.unitCount}`
export const countLabel = (count: number) => `${count}${T.unitCount}`
export const offerTabLabel = (label: string, count: number) => `${label} ${count}`
export const offerPendingReply = (o: OfferStatusRef, box: OfferBox) => box === 'received' && (o.status === 'SENT' || o.status === 'READ')
export const offerListTotal = (r: OfferListResult) => r.data?.page.total ?? r.data?.data.length ?? 0
