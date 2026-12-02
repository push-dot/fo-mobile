import { create } from 'zustand'
import { RECENT_SEARCH_LIMIT } from './constants'
import type { RecentSearches } from './types'

export const useRecentSearches = create<RecentSearches>((set) => ({
  terms: [],
  add: (t) => set((s) => ({ terms: [t, ...s.terms.filter((x) => x !== t)].slice(0, RECENT_SEARCH_LIMIT) })),
  remove: (t) => set((s) => ({ terms: s.terms.filter((x) => x !== t) })),
  clear: () => set({ terms: [] }),
}))
