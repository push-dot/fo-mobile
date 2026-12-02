import type { Posting } from '@push/api-client'
import { displayName } from '@/shared/utils'
import { LOCAL_DRAFT, MATERIAL_PICKER_COPY } from '../constants'
import { docMeta, postingMeta } from './quick-start-data'
import type { ChatDoc, MaterialPickSection, MaterialSectionLabels } from '../types'

export const materialSections = (labels: MaterialSectionLabels, now: Date, docs: ChatDoc[] = [], bookmarks: Posting[] = []): MaterialPickSection[] => [
  { title: labels.doc, rows: docs.map((d) => ({ id: d.id, title: displayName(d.fileName), meta: docMeta(d) })) },
  { title: labels.bookmark, rows: bookmarks.map((p) => ({ id: p.id, title: `${p.company} · ${p.title}`, meta: postingMeta(p, now) })) },
]

export const toggleId = (cur: string[], id: string) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])

export const pickedTitles = (sections: MaterialPickSection[], picks: string[]) =>
  sections
    .flatMap((s) => s.rows)
    .filter((r) => picks.includes(r.id))
    .map((r) => r.title)
    .join(', ')

export const addLabel = (count: number) => `${count}${MATERIAL_PICKER_COPY.addSuffix}`

export const materialPickerTarget = (bot: string | string[] | undefined) => (Array.isArray(bot) ? bot[0] : bot) || LOCAL_DRAFT
