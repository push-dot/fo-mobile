import { create } from 'zustand'
import type { PendingSessionState } from './types'

export const usePendingSession = create<PendingSessionState>((set) => ({
  session: null,
  hold: (session) => set({ session }),
  clear: () => set({ session: null }),
}))
