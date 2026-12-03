import { formatMonthDay } from '@/shared/utils'
import { sameDay } from './day-diff'
import type { Timestamped } from '../types'

export const dayLabel = (d: Date) => formatMonthDay(d)

export const dayBreaks = <T extends Timestamped>(items: T[]) =>
  items.map((item, i) => {
    const at = new Date(item.createdAt)
    const prev = items[i - 1]
    return { ...item, day: prev && sameDay(new Date(prev.createdAt), at) ? null : dayLabel(at) }
  })
