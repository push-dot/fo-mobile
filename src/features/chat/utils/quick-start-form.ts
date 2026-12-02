import { CALENDAR_TASKS, DEFAULT_DOC, HUB_DOC_ID, QS_COPY, QS_LIST_LAYOUTS, QS_MARK_SIZE, QS_ROW_HEIGHT, QS_ROW_NO_PARTS, QS_ROW_PARTS } from '../constants'
import type { QsDocChoice, QsDocOption, QuickStart, RowA11y, QsData, QsItem } from '../types'

const LINK = /^https?:\/\/\S+$/

const SCHEME = /^https?:\/\//

export const toggleSelection = (cur: string[], id: string, multi?: boolean) => (multi ? (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]) : [id])

export const segmentItems = (items: QsItem[] | undefined, seg: number) => items?.filter((i) => (i.seg ?? 0) === seg) ?? []

export const pickedItems = (layout: QuickStart['layout'], items: QsItem[] | undefined, sel: string[]) =>
  layout === 'calendar' ? (items ?? []) : (items ?? []).filter((i, k, all) => sel.includes(i.id) && all.findIndex((x) => x.id === i.id) === k)

export const docOptions = (docs: QsDocOption[] = []): QsDocOption[] => [{ id: HUB_DOC_ID, fileName: DEFAULT_DOC }, ...docs]

export const initialDoc = (qs: Pick<QuickStart, 'docLabel'>, d: QsData): QsDocChoice | undefined =>
  d.doc ? (qs.docLabel ? { name: d.doc } : { id: HUB_DOC_ID, name: DEFAULT_DOC }) : undefined

export const resolveDoc = (list: QsDocOption[], doc: QsDocChoice | undefined, hubId: string | undefined) => {
  const picked = doc && list.find((x) => (doc.id ? x.id === doc.id : x.fileName === doc.name))
  return { pickedId: picked?.id, name: picked?.fileName ?? doc?.name, documentId: picked?.id === HUB_DOC_ID ? hubId : picked?.id }
}

export const actionLabelOf = (qs: Pick<QuickStart, 'action' | 'layout'>, task: number, count: number) =>
  typeof qs.action === 'string' || qs.action === undefined
    ? qs.action
    : 'tasks' in qs.action
      ? CALENDAR_TASKS[task]
      : `${count}${qs.action.countSuffix}`

export const isListLayout = (layout: string) => QS_LIST_LAYOUTS.includes(layout)

export const copiedLink = (text: string) => {
  const trimmed = text.trim()
  return LINK.test(trimmed) ? trimmed : ''
}

export const withoutScheme = (url: string) => url.replace(SCHEME, '')

export const jobLabel = (job: Pick<QsItem, 'over' | 'title'>) => [job.over, job.title].filter(Boolean).join(' · ')

export const itemRowHeight = (layout: string, hasLogo: boolean) => (layout === 'status' ? QS_ROW_HEIGHT.status : layout === 'pick' && hasLogo ? QS_ROW_HEIGHT.logo : QS_ROW_HEIGHT.base)

export const itemMarkSize = (layout: string) => (layout === 'status' ? QS_MARK_SIZE.status : QS_MARK_SIZE.base)

const ROW_A11Y: Record<string, (on: boolean) => RowA11y> = {
  reply: () => ({ role: 'button' }),
  status: (on) => ({ role: 'checkbox', state: { checked: on } }),
}

export const itemRowA11y = (layout: string, on: boolean): RowA11y => (ROW_A11Y[layout] ?? ((v) => ({ role: 'radio', state: { selected: v } })))(on)

export const weekCountText = (n: number) => `${QS_COPY.weekPrefix} ${n}${QS_COPY.weekUnit}`

export const addedChips = (chips: string[], typed: string) => (typed.trim() ? [...chips, typed.trim()] : chips)

export const itemRowParts = (layout: string) => QS_ROW_PARTS[layout] ?? QS_ROW_NO_PARTS
