import { formatFullDate } from '@/shared/utils'
import { MARKETING_RESULT_COPY } from '../constants'

export const marketingResult = (on: boolean, iso: string | null, now: Date) => MARKETING_RESULT_COPY(formatFullDate(iso ? new Date(iso) : now), on)
