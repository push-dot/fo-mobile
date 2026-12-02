import { dayDiff } from './day-diff'
import { DDAY_PREFIX, DDAY_TODAY, MY_TEXT as T } from '../constants'

export const dday = (iso: string, now: Date) => {
  const n = dayDiff(new Date(iso), now)
  return n > 0 ? `${DDAY_PREFIX}${n}` : n === 0 ? DDAY_TODAY : T.closed
}
