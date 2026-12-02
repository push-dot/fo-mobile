import type { BlockedUser } from '@push/api-client'
import { BLOCKED_COPY, MY_TEXT as T } from '../constants'

export const blockedCount = (total: number | undefined) => (total === undefined ? undefined : `${total}${T.unitPeople}`)

export const blockedRowLabel = (total: number | undefined) => (total === undefined ? BLOCKED_COPY.title : `${BLOCKED_COPY.title} ${blockedCount(total)}`)

const blockedOn = (iso: string, now: Date) => {
  const d = new Date(iso)
  const monthDay = `${d.getMonth() + 1}${T.month} ${d.getDate()}${T.day}`
  return d.getFullYear() === now.getFullYear() ? monthDay : `${d.getFullYear()}${T.year} ${monthDay}`
}

export const blockedLine = (b: BlockedUser, now: Date) => `${blockedOn(b.createdAt, now)}${T.blocked}`
