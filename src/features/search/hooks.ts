import { useState } from 'react'
import { useDebouncedQuery } from '@/shared/hooks/use-debounced-query'
import { useSearchResults, useTrendingTerms } from './api/hooks'
import { DEFAULT_SEARCH_SORT, SEARCH_DEBOUNCE_MS, TABS } from './constants'
import { useRecentSearches } from './stores'
import type { SearchSort, SearchTab } from './types'

export const useSearchQuery = () => useDebouncedQuery(SEARCH_DEBOUNCE_MS)

export const useSearchPage = (initialTab: SearchTab) => {
  const { text, q, setText, search } = useSearchQuery()
  const [tab, setTab] = useState<SearchTab>(initialTab)
  const [sort, setSort] = useState<SearchSort>(DEFAULT_SEARCH_SORT)
  const recent = useRecentSearches()
  const popular = useTrendingTerms()
  const results = useSearchResults(q, tab, sort)
  const remember = () => {
    if (q) recent.add(q)
  }
  const submit = () => {
    search(text)
    if (text.trim()) recent.add(text.trim())
  }
  const pick = (term: string) => {
    search(term)
    recent.add(term)
  }
  return { text, q, setText, search, submit, pick, remember, tab, setTab, activeTab: TABS.find((t) => t.key === tab)!, sort, setSort, recent, popular, results }
}
