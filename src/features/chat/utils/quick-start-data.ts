import type { Posting } from '@push/api-client'
import { careerLabel } from '@push/shared'
import { dday } from '@/features/my'
import type { QuickStart, ChatDoc, QsItem } from '../types'
import { AGO_COPY, BYTES_PER_KB, BYTES_PER_MB, QS_DATA_COPY, SIZE_UNIT_KB, SIZE_UNIT_MB } from '../constants'

export const initialPicks = (qs: Pick<QuickStart, 'layout' | 'multi'>, items: QsItem[]) => {
  const chosen = items.filter((i) => i.selected).map((i) => i.id)
  return chosen.length || qs.layout !== 'cards' || qs.multi ? chosen : items.slice(0, 1).map((i) => i.id)
}

export const docMeta = (d: Pick<ChatDoc, 'size' | 'createdAt'>) => {
  const at = new Date(d.createdAt)
  const size = d.size >= BYTES_PER_MB ? `${(d.size / BYTES_PER_MB).toFixed(1)}${SIZE_UNIT_MB}` : `${Math.max(1, Math.round(d.size / BYTES_PER_KB))}${SIZE_UNIT_KB}`
  return `${size} · ${at.getMonth() + 1}${AGO_COPY.month} ${at.getDate()}${AGO_COPY.day}`
}

export const postingMeta = (p: Posting, now: Date) =>
  [p.location, p.careerMin === 0 && !p.careerMax ? careerLabel(p) : `${QS_DATA_COPY.career} ${careerLabel(p)}`, p.deadline && dday(p.deadline, now)].filter(Boolean).join(' · ')

export const startLink = (typed: string, copied: string) => (typed.trim() ? typed : copied)
