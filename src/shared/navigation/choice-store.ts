import { create } from 'zustand'
import type { ChoiceModalState } from './types'

export const useChoiceModal = create<ChoiceModalState>(() => ({ request: null }))
