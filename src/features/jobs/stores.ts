import { create } from 'zustand'
import { DEFAULT_SORT, EMPTY } from './constants'
import type { JobListState } from './types'

export const useJobListStore = create<JobListState>()((set) => ({
  filters: EMPTY,
  sort: DEFAULT_SORT,
  setFilters: (filters) => set({ filters }),
  setSort: (sort) => set({ sort }),
  reset: () => set({ filters: EMPTY, sort: DEFAULT_SORT }),
}))
