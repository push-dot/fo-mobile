import { formatMonthDay } from '@/shared/utils'
import { WEEKDAYS, MY_TEXT as T } from '../constants'
import { dayDiff } from './day-diff'

export const dayTitle = (d: Date, now: Date) => {
  const base = `${formatMonthDay(d)} ${WEEKDAYS[d.getDay()]}${T.weekday}`
  const n = dayDiff(d, now)
  return n === 0 ? `${base} · ${T.today}` : n === 1 ? `${base} · ${T.tomorrow}` : base
}
