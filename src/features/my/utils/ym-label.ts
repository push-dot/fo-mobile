import { MY_TEXT as T } from '../constants'

export const ymLabel = (ym: string) => {
  const [y, m] = ym.split('-')
  return `${y}${T.year} ${Number(m)}${T.month}`
}
