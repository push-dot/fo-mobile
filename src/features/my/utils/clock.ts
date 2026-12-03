import { formatClock } from '@/shared/utils'

export const clock = (iso: string) => {
  const d = new Date(iso)
  return formatClock(d.getHours(), d.getMinutes())
}
