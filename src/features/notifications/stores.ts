import { create } from 'zustand'
import type { PushOpenState } from './types'

export const usePushOpenStore = create<PushOpenState>(() => ({ handledId: null }))
