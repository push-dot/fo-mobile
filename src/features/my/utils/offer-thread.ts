import type { Offer, OfferMessage } from '@push/api-client'
import type { OfferBox, ThreadItem, ThreadSendState } from '../types'
import { dayBreaks } from './day-breaks'
import { MY_TEXT as T } from '../constants'

export const offerViewerId = (o: Offer, box: OfferBox) => (box === 'received' ? o.recipient.id : o.sender.id)

export const offerThread = (o: Offer, messages: OfferMessage[]) => {
  const rows = messages.map((m) => ({ id: m.id, senderId: m.sender.id, body: m.body, createdAt: m.createdAt }))
  return dayBreaks(rows.length ? [{ id: o.id, senderId: o.sender.id, body: o.message, createdAt: o.createdAt }, ...rows] : [])
}

export const offerDay = (o: Pick<Offer, 'createdAt'>) => dayBreaks([{ createdAt: o.createdAt }])[0]!.day

export const threadItems = (
  o: Offer,
  messages: OfferMessage[] | undefined,
  state: ThreadSendState,
): ThreadItem[] => {
  const thread = offerThread(o, messages ?? [])
  const empty = messages?.length === 0 && state.pending === null && state.failed.length === 0
  return [
    ...thread.map((m, i): ThreadItem => ({ kind: 'msg', key: m.id, m, first: i === 0 })),
    ...(thread.length === 0 && o.posting ? ([{ kind: 'posted', key: 'posted' }] satisfies ThreadItem[]) : []),
    ...(empty ? ([{ kind: 'empty', key: 'empty' }] satisfies ThreadItem[]) : []),
    ...(state.pending !== null ? ([{ kind: 'pending', key: 'pending', body: state.pending }] satisfies ThreadItem[]) : []),
    ...state.failed.map((f): ThreadItem => ({ kind: 'failed', key: f.key, f })),
  ]
}

export const whoProfileLabel = (name: string) => `${name}${T.whoProfile}`

export const postingBubbleLabel = (company: string, title: string) => `${T.postingBubble}${company} ${title}`
