import { MARKETING_RESULT_COPY as C } from '../constants'

export const marketingResult = (on: boolean, iso: string | null, now: Date) => {
  const d = iso ? new Date(iso) : now
  const day = `${d.getFullYear()}${C.year}${d.getMonth() + 1}${C.month}${d.getDate()}${C.day}`
  return `${day}${C.lead}${on ? C.on : C.off}${C.tail}`
}
