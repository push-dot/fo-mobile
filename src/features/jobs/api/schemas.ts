import type { PostingFilters, SourceItem } from '@push/api-client'
import { AI_ORIGIN } from '../constants'
import type { ApplyBody, ApplyDoc, Filters, PostingSort } from '../types'
import { monthDay } from '../utils/apply-doc'

export const toQuery = (f: Filters): PostingFilters =>
  Object.fromEntries(Object.entries(f).filter(([, v]) => v.length > 0)) as PostingFilters

export const listQuery = (f: Filters, sort: PostingSort): PostingFilters => ({ ...toQuery(f), sort })

export const applyDoc = (s: SourceItem): ApplyDoc => {
  const ai = s.origin === AI_ORIGIN
  const date = s.createdAt
  return { id: s.id, name: s.fileName, ai, note: date ? monthDay(date) : '', kind: s.kind ?? null, date }
}

export const applyBody = (main: ApplyDoc | undefined, extras: ApplyDoc[]): ApplyBody => {
  const docs = [main, ...extras].filter((d): d is ApplyDoc => !!d)
  return {
    documentIds: docs.filter((d) => d.ai).map((d) => d.id),
    sourceIds: docs.filter((d) => !d.ai).map((d) => d.id),
  }
}
