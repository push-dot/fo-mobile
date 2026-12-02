import { create } from 'zustand'
import type { HomeHydrationState } from './types'

export const useHomeHydration = create<HomeHydrationState>(() => ({ userId: null }))
