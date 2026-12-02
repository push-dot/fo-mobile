import { Platform } from 'react-native'
import {
  fetchProducts,
  finishTransaction,
  getAvailablePurchases,
  getPendingTransactionsIOS,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  restorePurchases,
  type Purchase,
} from 'expo-iap'
import type { IapHandlers, IapState } from './types'

const state: IapState = { handlers: null, connecting: null }
const claimed = new Set<string>()

const listen = () => {
  purchaseUpdatedListener((purchase) => state.handlers?.onPurchase(purchase), { dedupeTransactionIOS: false })
  purchaseErrorListener((error) => state.handlers?.onError(error.code))
}

const connect = () => {
  state.connecting ??= initConnection().catch((error: unknown) => {
    state.connecting = null
    throw error
  })
  return state.connecting
}

export const iapConnect = (next: IapHandlers) => {
  if (!state.handlers) listen()
  state.handlers = next
  return connect()
}

export const iapEnsureConnected = (fallback: IapHandlers) => {
  if (!state.handlers) {
    listen()
    state.handlers = fallback
  }
  return connect()
}

export const iapPlatform = () => (Platform.OS === 'android' ? ('android' as const) : ('ios' as const))

export const iapClaim = (token: string | null | undefined) => {
  if (!token || claimed.has(token)) return false
  claimed.add(token)
  return true
}

export const iapRelease = (token: string | null | undefined) => {
  if (token) claimed.delete(token)
}

export const iapSubscriptionProducts = (sku: string) => fetchProducts({ skus: [sku], type: 'subs' })

export const iapAvailablePurchases = () => getAvailablePurchases()

export const iapPendingTransactionsIOS = () => getPendingTransactionsIOS()

export const iapRestorePurchases = () => restorePurchases()

export const iapRequestPurchase: typeof requestPurchase = (request) => requestPurchase(request)

export const iapFinish = (purchase: Purchase, isConsumable: boolean) => finishTransaction({ purchase, isConsumable })
