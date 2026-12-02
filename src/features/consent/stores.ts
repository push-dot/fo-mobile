import { create } from 'zustand'
import type { ConsentModalState } from './types'

export const useConsentModal = create<ConsentModalState>(() => ({ request: null }))
