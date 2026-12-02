import { MORE_MARK, TABS } from '../constants'
import type { SearchItem, SearchTab, SearchTabList } from '../types'

export const isSearchTab = (v: unknown): v is SearchTab => TABS.some((t) => t.key === v)

export const chipCount = (list: SearchTabList, counted: number | undefined) =>
  (list.isPlaceholderData ? undefined : list.data?.pages[0]?.page.total) ?? counted

export const searchItemKey = (x: SearchItem) => ('userId' in x ? x.userId : x.id)

export const searchItemType = (x: SearchItem) => ('userId' in x ? 'person' : 'company' in x ? 'posting' : 'post')

export const summaryCount = (count: string, more: boolean) => `${count}${more ? MORE_MARK : ''}`

export const chipLabel = (label: string, count: string | undefined) => (count === undefined ? label : `${label} ${count}`)
