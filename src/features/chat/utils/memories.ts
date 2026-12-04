import { COUNT_UNIT, MEMORY_MAX } from '../constants'

export const memoryCount = (rows?: readonly unknown[]) => (rows ? COUNT_UNIT.items(rows.length) : undefined)

export const memoryDraft = (text: string, original: string) => {
  const next = text.trim()
  return next && next.length <= MEMORY_MAX && next !== original ? next : null
}
