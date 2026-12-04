import type { DataEnvelope, Post, Posting, Profile } from '@push/api-client'

export type SearchSort = 'relevance'

export type SearchTab = 'postings' | 'people' | 'posts'

export type SearchCounts = Partial<Record<SearchTab, number>>

export type SearchItem = Posting | Profile | Post

export type SearchTabList = { data?: { pages: { page: { total?: number } }[] }; isPlaceholderData: boolean }

export type SearchChip = { key: SearchTab; label: string; amount: (count: string) => string; count: number | undefined }

export type RecentSearches = { terms: string[]; add: (t: string) => void; remove: (t: string) => void; clear: () => void }

export type PersonRowProps = { p: Profile; q: string; onOpen: () => void }

export type PostRowProps = { p: Post; q: string; onOpen: () => void }

export type PostingRowProps = { p: Posting; q: string; onOpen: () => void }

export type SearchBarProps = { value: string; onChange: (v: string) => void; onSubmit: () => void }

export type SearchPopularProps = { terms: { term: string }[]; onPick: (term: string) => void }

export type SearchRecentsProps = { terms: string[]; onSearch: (term: string) => void; onRemove: (term: string) => void; onClear: () => void }

export type SearchResultRowProps = { item: SearchItem; q: string; onOpen: () => void }

export type SearchResultsEmptyProps = { loading: boolean; failed: boolean; done: boolean; onRetry: () => void }

export type SearchResultsHeaderProps = {
  q: string
  chips: SearchChip[]
  tab: SearchTab
  onTab: (tab: SearchTab) => void
  loading: boolean
  shown: boolean
  total: number
  more: boolean
  sort: SearchSort
  onSort: (sort: SearchSort) => void
}

export type SearchSortMenuProps = { sort: SearchSort; onSort: (sort: SearchSort) => void }

export type SearchCountsResponse = DataEnvelope<Partial<Record<keyof SearchCounts, unknown>>>

export type LabeledOption<K extends string = string> = { key: K; label: string }

export type SearchTabMeta = LabeledOption<SearchTab> & { amount: (count: string) => string }

export type TransitionEndEvent = { data?: { closing?: boolean } }
