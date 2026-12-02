import { RECENT_LIMIT } from './constants'
import type { Paged } from './types'

export const recent = <T>(list: readonly T[], limit = RECENT_LIMIT): T[] => list.slice(0, Math.max(limit, 0))

export const firstParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export const toggle = <T,>(list: readonly T[], value: T): T[] => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value])

export const loadNextPage = (q: Paged) => () => void (q.hasNextPage && !q.isFetchingNextPage && q.fetchNextPage())
