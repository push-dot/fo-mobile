import type { Posting } from '@push/api-client'
import { careerLabel } from '@push/shared'
import { dday } from '@/features/my'
import { formatMonthDay } from '@/shared/utils'
import type { QuickStart, ChatDoc, QsItem } from '../types'
import { BYTES_PER_KB, BYTES_PER_MB, QS_DATA_COPY, SIZE_UNIT_KB, SIZE_UNIT_MB } from '../constants'
import { LOCALE } from '@/shared/i18n'

export const initialPicks = (qs: Pick<QuickStart, 'layout' | 'multi'>, items: QsItem[]) => {
  const chosen = items.filter((i) => i.selected).map((i) => i.id)
  return chosen.length || qs.layout !== 'cards' || qs.multi ? chosen : items.slice(0, 1).map((i) => i.id)
}

export const docMeta = (d: Pick<ChatDoc, 'size' | 'createdAt'>) => {
  const at = new Date(d.createdAt)
  const size = d.size >= BYTES_PER_MB ? `${(d.size / BYTES_PER_MB).toFixed(1)}${SIZE_UNIT_MB}` : `${Math.max(1, Math.round(d.size / BYTES_PER_KB))}${SIZE_UNIT_KB}`
  return `${size} · ${formatMonthDay(at)}`
}

export const postingMeta = (p: Posting, now: Date) =>
  [p.location, p.careerMin === 0 && !p.careerMax ? careerLabel(p, LOCALE) : `${QS_DATA_COPY.career} ${careerLabel(p, LOCALE)}`, p.deadline && dday(p.deadline, now)].filter(Boolean).join(' · ')

export const startLink = (typed: string, copied: string) => (typed.trim() ? typed : copied)
