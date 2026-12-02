import { create } from 'zustand'
import type { PurchaseStoreState } from './types'

export const usePurchaseStore = create<PurchaseStoreState>(() => ({ pending: false }))
