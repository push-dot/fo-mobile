import { sameDay } from './day-diff'
import { MY_TEXT as T } from '../constants'
import type { Timestamped } from '../types'

export const dayLabel = (d: Date) => `${d.getMonth() + 1}${T.month} ${d.getDate()}${T.day}`

export const dayBreaks = <T extends Timestamped>(items: T[]) =>
  items.map((item, i) => {
    const at = new Date(item.createdAt)
    const prev = items[i - 1]
    return { ...item, day: prev && sameDay(new Date(prev.createdAt), at) ? null : dayLabel(at) }
  })
