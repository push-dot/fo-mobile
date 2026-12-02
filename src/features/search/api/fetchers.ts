import { api, http } from '@/shared/infrastructure'
import { SEARCH_COUNTS_PATH, SEARCH_PAGE_LIMIT } from '../constants'
import type { SearchTab, SearchCountsResponse } from '../types'
import { toSearchCounts } from './schemas'

export const fetchSearch = <T extends SearchTab>(q: string, type: T, cursor: string | undefined) =>
  api.search(q, type, { limit: SEARCH_PAGE_LIMIT, cursor })

export const fetchSearchCounts = async (q: string) => toSearchCounts(await http.get<SearchCountsResponse>(SEARCH_COUNTS_PATH, { query: { q } }))

export const fetchTrending = () => api.searchTrending()
