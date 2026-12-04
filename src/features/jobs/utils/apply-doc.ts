import { formatMonthDay } from '@/shared/utils'
import { PORTFOLIO_KIND } from '../constants'
import type { ApplyDoc } from '../types'

export const monthDay = (iso: string) => formatMonthDay(new Date(iso))

export const splitApplyDocs = (docs: ApplyDoc[]) => ({
  main: docs.filter((d) => d.kind !== PORTFOLIO_KIND),
  extras: docs.filter((d) => d.kind === PORTFOLIO_KIND),
})

export const extraNote = (d: ApplyDoc) => (d.date ? monthDay(d.date) : '')
