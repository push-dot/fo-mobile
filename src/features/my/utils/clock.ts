import { DATE_PART_WIDTH, CLOCK_HALF_DAY, MY_TEXT as T } from '../constants'

export const clock = (iso: string) => {
  const d = new Date(iso)
  const h = d.getHours()
  return `${h < CLOCK_HALF_DAY ? T.am : T.pm} ${h % CLOCK_HALF_DAY || CLOCK_HALF_DAY}:${String(d.getMinutes()).padStart(DATE_PART_WIDTH, '0')}`
}
