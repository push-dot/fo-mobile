import { formatYearMonth } from '@/shared/utils'

export const ymLabel = (ym: string) => {
  const [y, m] = ym.split('-')
  return formatYearMonth(Number(y), Number(m))
}
