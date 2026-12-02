import { COUNT_UNIT, MEMORY_MAX } from '../constants'

export const memoryCount = (rows?: readonly unknown[]) => (rows ? `${rows.length}${COUNT_UNIT.items}` : undefined)

export const memoryDraft = (text: string, original: string) => {
  const next = text.trim()
  return next && next.length <= MEMORY_MAX && next !== original ? next : null
}
