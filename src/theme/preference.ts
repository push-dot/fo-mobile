import { create } from 'zustand'
import type { ThemePreferenceState } from './types'

export const useThemePreference = create<ThemePreferenceState>((set) => ({
  choice: 'system',
  ready: false,
  hydrate: (choice) => set({ choice, ready: true }),
  setChoice: (choice) => set({ choice }),
}))
