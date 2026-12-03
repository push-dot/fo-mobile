import type { BlockedUser } from '@push/api-client'
import { formatFullDate, formatMonthDay } from '@/shared/utils'
import { BLOCKED_COPY, MY_TEXT as T } from '../constants'

export const blockedCount = (total: number | undefined) => (total === undefined ? undefined : `${total}${T.unitPeople}`)

export const blockedRowLabel = (total: number | undefined) => (total === undefined ? BLOCKED_COPY.title : `${BLOCKED_COPY.title} ${blockedCount(total)}`)

const blockedOn = (iso: string, now: Date) => {
  const d = new Date(iso)
  return d.getFullYear() === now.getFullYear() ? formatMonthDay(d) : formatFullDate(d)
}

export const blockedLine = (b: BlockedUser, now: Date) => `${blockedOn(b.createdAt, now)}${T.blocked}`
