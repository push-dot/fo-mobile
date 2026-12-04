import type { BlockedUser } from '@push/api-client'
import { formatFullDate, formatMonthDay } from '@/shared/utils'
import { BLOCKED_COPY, MY_TEXT as T } from '../constants'

export const blockedCount = (total: number | undefined) => (total === undefined ? undefined : T.people(total))

export const blockedRowLabel = (total: number | undefined) => (total === undefined ? BLOCKED_COPY.title : T.blockedRow(total))

const blockedOn = (iso: string, now: Date) => {
  const d = new Date(iso)
  return d.getFullYear() === now.getFullYear() ? formatMonthDay(d) : formatFullDate(d)
}

export const blockedLine = (b: BlockedUser, now: Date) => T.blockedOn(blockedOn(b.createdAt, now))
