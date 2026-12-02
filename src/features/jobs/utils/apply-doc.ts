import { MONTH_DAY, PORTFOLIO_KIND } from '../constants'
import type { ApplyDoc } from '../types'

export const monthDay = (iso: string) => {
  const d = new Date(iso)
  return `${d.getMonth() + 1}${MONTH_DAY.month}${d.getDate()}${MONTH_DAY.day}`
}

export const splitApplyDocs = (docs: ApplyDoc[]) => ({
  main: docs.filter((d) => d.kind !== PORTFOLIO_KIND),
  extras: docs.filter((d) => d.kind === PORTFOLIO_KIND),
})

export const extraNote = (d: ApplyDoc) => (d.date ? monthDay(d.date) : '')
