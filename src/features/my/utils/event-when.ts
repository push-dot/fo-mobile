import { clock } from './clock'
import { dayLabel } from './day-breaks'
import { dayDiff } from './day-diff'
import { MY_TEXT as T } from '../constants'

export const eventWhen = (iso: string, now: Date) => {
  const d = new Date(iso)
  const n = dayDiff(d, now)
  return `${n === 0 ? T.today : n === 1 ? T.tomorrow : dayLabel(d)} ${clock(iso)}`
}
