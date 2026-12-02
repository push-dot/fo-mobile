import { create } from 'zustand'
import { EMPTY_SHEET } from './constants'
import type { HubFilterState } from './types'

export const useHubFilterStore = create<HubFilterState>()((set) => ({
  category: [],
  sheet: EMPTY_SHEET,
  setCategory: (category) => set({ category }),
  setSheet: (sheet) => set({ sheet }),
  reset: () => set({ category: [], sheet: EMPTY_SHEET }),
}))
