import { create } from 'zustand'
import type { OpenedDetails } from './types'

export const useOpenedDetails = create<OpenedDetails>((set) => ({
  opened: {},
  markOpened: (path) => set((s) => (s.opened[path] ? s : { opened: { ...s.opened, [path]: true } })),
}))
