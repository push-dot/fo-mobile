import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { verifyBody } from '../api/schemas'
import { IAP_DEFERRED_PRO_MESSAGE, IAP_FAILED_MESSAGE, IAP_OTHER_ACCOUNT_MESSAGE, IAP_PRODUCT_PRO, IAP_PRODUCT_TOPUP, IAP_PRODUCT_ULTRA } from '../constants'
import type { Listener } from './types'

const h = vi.hoisted(() => ({
  alert: vi.fn(),
  requestPurchase: vi.fn(),
  verify: vi.fn(),
  finish: vi.fn(),
  invalidate: vi.fn(),
  pendingIOS: vi.fn(),
  available: vi.fn(),
  fetchProducts: vi.fn(),
  platform: { OS: 'ios' as 'ios' | 'android' },
  onUpdate: null as Listener<unknown> | null,
  onError: null as Listener<{ code?: string }> | null,
}))

vi.mock('react-native', () => ({ Platform: h.platform, Alert: { alert: vi.fn() } }))
vi.mock('../api/fetchers', () => ({ verifyPurchase: h.verify }))
vi.mock('@/shared/infrastructure', () => import('@/shared/infrastructure/iap'))
vi.mock('@/features/auth', () => ({ useSessionUserId: vi.fn() }))
vi.mock('@/shared/hooks/use-flow-state', () => {
  const states = new Map<string, unknown>()
  return { useFlowState: <T,>(key: string, init: () => T) => (states.has(key) ? states : states.set(key, init())).get(key) as T }
})
vi.mock('@tanstack/react-query', async (actual) => ({
  ...(await actual<object>()),
  useQueryClient: () => queryClient,
  useMutation: (options: { mutationFn: unknown }) => ({ mutateAsync: options.mutationFn }),
}))
vi.mock('expo-iap', () => ({
  fetchProducts: h.fetchProducts,
  finishTransaction: h.finish,
  getAvailablePurchases: h.available,
  getPendingTransactionsIOS: h.pendingIOS,
  initConnection: vi.fn(async () => true),
  restorePurchases: vi.fn(),
  requestPurchase: h.requestPurchase,
  purchaseUpdatedListener: (listener: Listener<unknown>) => {
    h.onUpdate = listener
  },
  purchaseErrorListener: (listener: Listener<{ code?: string }>) => {
    h.onError = listener
  },
}))

const queryClient = new QueryClient()
queryClient.invalidateQueries = h.invalidate
const { usePurchaseActions: purchaseActions, usePurchaseRecover: purchaseRecover } = await import('../hooks')
const { usePurchaseStore } = await import('../stores')

const recoverPurchases = purchaseRecover()
const actions = purchaseActions(h.alert)
const usePersonalPurchase = () => ({ ...actions, pending: usePurchaseStore.getState().pending })

beforeEach(() => {
  h.alert.mockClear()
  h.requestPurchase.mockReset()
  h.verify.mockReset()
  h.finish.mockReset()
  h.invalidate.mockClear()
  h.pendingIOS.mockReset()
  h.available.mockReset()
  h.fetchProducts.mockReset()
  h.platform.OS = 'ios'
})

describe('usePersonalPurchase', () => {
  it('clears pending and alerts once when the store sends a purchase without a token', async () => {
    h.requestPurchase.mockResolvedValue(undefined)
    usePersonalPurchase().buyCredits()
    expect(usePersonalPurchase().pending).toBe(true)
    await vi.waitFor(() => expect(h.requestPurchase).toHaveBeenCalled())
    h.onUpdate?.({ productId: IAP_PRODUCT_TOPUP, purchaseState: 'purchased', purchaseToken: null })
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.alert).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledWith(IAP_FAILED_MESSAGE)
  })

  it('alerts once when the error listener fires and the request also rejects', async () => {
    h.requestPurchase.mockImplementation(async () => {
      h.onError?.({ code: 'network-error' })
      throw Object.assign(new Error('network'), { code: 'network-error' })
    })
    usePersonalPurchase().buyCredits()
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(h.alert).toHaveBeenCalledTimes(1)
  })
})

describe('recoverPurchases', () => {
  const unacked = { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'tok-a', isAcknowledgedAndroid: false }
  const acked = { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'tok-b', isAcknowledgedAndroid: true }

  it('settles an unacknowledged android purchase and refreshes the account', async () => {
    h.platform.OS = 'android'
    h.available.mockResolvedValue([unacked, acked])
    await recoverPurchases()
    expect(h.verify).toHaveBeenCalledTimes(1)
    expect(h.verify).toHaveBeenCalledWith({ platform: 'GOOGLE_PLAY', productId: IAP_PRODUCT_TOPUP, purchaseToken: 'tok-a' })
    expect(h.finish).toHaveBeenCalledTimes(1)
    expect(h.invalidate).toHaveBeenCalledTimes(1)
  })

  it('settles unfinished ios transactions', async () => {
    h.pendingIOS.mockResolvedValue([{ productId: IAP_PRODUCT_TOPUP, purchaseToken: 'jws' }])
    await recoverPurchases()
    expect(h.verify).toHaveBeenCalledWith({ platform: 'APP_STORE', productId: IAP_PRODUCT_TOPUP, signedTransaction: 'jws' })
    expect(h.available).not.toHaveBeenCalled()
  })

  it('recovers instead of alerting when the top-up is already owned', async () => {
    h.pendingIOS.mockResolvedValue([{ productId: IAP_PRODUCT_TOPUP, purchaseToken: 'owned-jws' }])
    h.requestPurchase.mockRejectedValue(Object.assign(new Error('owned'), { code: 'already-owned' }))
    usePersonalPurchase().buyCredits()
    await vi.waitFor(() => expect(h.verify).toHaveBeenCalled())
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.finish).toHaveBeenCalledTimes(1)
    expect(h.alert).not.toHaveBeenCalled()
  })

  it('alerts when recovery settles only another product', async () => {
    h.pendingIOS.mockResolvedValue([{ productId: IAP_PRODUCT_PRO, purchaseToken: 'sub-jws' }])
    h.requestPurchase.mockRejectedValue(Object.assign(new Error('owned'), { code: 'already-owned' }))
    usePersonalPurchase().buyCredits()
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.verify).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledWith(IAP_FAILED_MESSAGE)
  })

  it('holds pending and then alerts once when recovery settles nothing', async () => {
    let empty: (purchases: unknown[]) => void = () => {}
    h.pendingIOS.mockImplementation(() => new Promise((resolve) => { empty = resolve }))
    h.requestPurchase.mockImplementation(async () => {
      h.onError?.({ code: 'already-owned' })
      throw Object.assign(new Error('owned'), { code: 'already-owned' })
    })
    usePersonalPurchase().buyCredits()
    await vi.waitFor(() => expect(h.pendingIOS).toHaveBeenCalled())
    expect(usePersonalPurchase().pending).toBe(true)
    empty([])
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.pendingIOS).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledWith(IAP_FAILED_MESSAGE)
  })

  it('skips android purchases the store still holds as pending', async () => {
    h.platform.OS = 'android'
    h.available.mockResolvedValue([{ ...unacked, purchaseState: 'pending' }])
    await expect(recoverPurchases()).resolves.toEqual([])
    expect(h.verify).not.toHaveBeenCalled()
  })

  it('stays silent when verify fails', async () => {
    h.platform.OS = 'android'
    h.available.mockResolvedValue([unacked])
    h.verify.mockRejectedValue(new Error('verify down'))
    await expect(recoverPurchases()).resolves.toEqual([])
    expect(h.alert).not.toHaveBeenCalled()
    expect(h.finish).not.toHaveBeenCalled()
    expect(h.invalidate).not.toHaveBeenCalled()
    expect(usePersonalPurchase().pending).toBe(false)
  })
})

describe('restore', () => {
  it('refreshes the account even when one restored purchase fails', async () => {
    h.available.mockResolvedValue([
      { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'r1' },
      { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'r2' },
    ])
    h.verify.mockRejectedValueOnce(new Error('first fails'))
    usePersonalPurchase().restore()
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.verify).toHaveBeenCalledTimes(2)
    expect(h.invalidate).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledTimes(1)
  })
})

describe('android plan change', () => {
  const replacing = (oldProductId: string, replacementMode: string) => ({
    purchaseToken: 'owned-token',
    subscriptionProductReplacementParams: { oldProductId, replacementMode },
  })

  const owning = (sku: string, owned: Record<string, unknown>) => {
    h.platform.OS = 'android'
    h.fetchProducts.mockResolvedValue([{ id: sku, subscriptionOffers: [{ offerTokenAndroid: 'offer' }] }])
    h.available.mockResolvedValue([{ productId: IAP_PRODUCT_TOPUP, purchaseToken: 'topup-token' }, owned])
  }

  it.each([
    ['charges the prorated price when upgrading', IAP_PRODUCT_PRO, 'PRO' as const, 'ULTRA' as const, IAP_PRODUCT_ULTRA, replacing(IAP_PRODUCT_PRO, 'charge-prorated-price')],
    ['defers the change when downgrading', IAP_PRODUCT_ULTRA, 'ULTRA' as const, 'PRO' as const, IAP_PRODUCT_PRO, replacing(IAP_PRODUCT_ULTRA, 'deferred')],
    ['sends a plain request when no other plan is owned', IAP_PRODUCT_ULTRA, 'FREE' as const, 'ULTRA' as const, IAP_PRODUCT_ULTRA, {}],
  ])('%s', async (_name, ownedProductId, serverPlan, plan, sku, replacement) => {
    owning(sku, { productId: ownedProductId, purchaseToken: 'owned-token' })
    h.requestPurchase.mockRejectedValue(Object.assign(new Error('cancelled'), { code: 'user-cancelled' }))
    usePersonalPurchase().buyPlan(plan, serverPlan)
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.requestPurchase).toHaveBeenCalledWith({
      type: 'subs',
      request: {
        google: { skus: [sku], subscriptionOffers: [{ sku, offerToken: 'offer' }], ...replacement },
      },
    })
  })

  it.each([
    ['the signed-in account is on FREE', 'FREE' as const],
    ['the signed-in account is on another plan', 'ULTRA' as const],
  ])('skips the purchase and alerts when the owned plan is not the signed-in account plan: %s', async (_name, serverPlan) => {
    owning(IAP_PRODUCT_ULTRA, { productId: IAP_PRODUCT_PRO, purchaseToken: 'owned-token' })
    usePersonalPurchase().buyPlan('ULTRA', serverPlan)
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.requestPurchase).not.toHaveBeenCalled()
    expect(h.alert).toHaveBeenCalledWith(IAP_OTHER_ACCOUNT_MESSAGE)
  })

  it('ignores an owned plan the store still holds as pending', async () => {
    owning(IAP_PRODUCT_ULTRA, { productId: IAP_PRODUCT_PRO, purchaseToken: 'owned-token', purchaseState: 'pending' })
    h.requestPurchase.mockRejectedValue(Object.assign(new Error('cancelled'), { code: 'user-cancelled' }))
    usePersonalPurchase().buyPlan('ULTRA', 'FREE')
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.requestPurchase).toHaveBeenCalledWith({
      type: 'subs',
      request: { google: { skus: [IAP_PRODUCT_ULTRA], subscriptionOffers: [{ sku: IAP_PRODUCT_ULTRA, offerToken: 'offer' }] } },
    })
    expect(h.alert).not.toHaveBeenCalled()
  })

  it.each([
    ['the store delivers the replacement under the original plan', IAP_PRODUCT_ULTRA],
    ['the store delivers the replacement under the new plan', IAP_PRODUCT_PRO],
  ])('tells the user once that the downgrade starts at the next billing date: %s', async (_name, productId) => {
    owning(IAP_PRODUCT_PRO, { productId: IAP_PRODUCT_ULTRA, purchaseToken: 'owned-token' })
    h.requestPurchase.mockResolvedValue(undefined)
    usePersonalPurchase().buyPlan('PRO', 'ULTRA')
    await vi.waitFor(() => expect(h.requestPurchase).toHaveBeenCalled())
    h.onUpdate?.({ productId, purchaseState: 'purchased', purchaseToken: 'replacement-token' })
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    h.onUpdate?.({ productId, purchaseState: 'purchased', purchaseToken: 'renewal-token' })
    await vi.waitFor(() => expect(h.verify).toHaveBeenCalledTimes(2))
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(h.verify).toHaveBeenCalledWith({ platform: 'GOOGLE_PLAY', productId, purchaseToken: 'replacement-token' })
    expect(h.alert).toHaveBeenCalledTimes(1)
    expect(h.alert).toHaveBeenCalledWith(IAP_DEFERRED_PRO_MESSAGE)
  })

  it('drops the downgrade notice when verifying the replacement fails', async () => {
    owning(IAP_PRODUCT_PRO, { productId: IAP_PRODUCT_ULTRA, purchaseToken: 'owned-token' })
    h.requestPurchase.mockResolvedValue(undefined)
    h.verify.mockRejectedValueOnce(new Error('verify failed'))
    usePersonalPurchase().buyPlan('PRO', 'ULTRA')
    await vi.waitFor(() => expect(h.requestPurchase).toHaveBeenCalled())
    h.onUpdate?.({ productId: IAP_PRODUCT_ULTRA, purchaseState: 'purchased', purchaseToken: 'replacement-token' })
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    h.onUpdate?.({ productId: IAP_PRODUCT_ULTRA, purchaseState: 'purchased', purchaseToken: 'retry-token' })
    await vi.waitFor(() => expect(h.verify).toHaveBeenCalledTimes(2))
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(h.alert).not.toHaveBeenCalledWith(IAP_DEFERRED_PRO_MESSAGE)
  })

  it('does not show the downgrade notice when the upgrade settles', async () => {
    owning(IAP_PRODUCT_ULTRA, { productId: IAP_PRODUCT_PRO, purchaseToken: 'owned-token' })
    h.requestPurchase.mockResolvedValue(undefined)
    usePersonalPurchase().buyPlan('ULTRA', 'PRO')
    await vi.waitFor(() => expect(h.requestPurchase).toHaveBeenCalled())
    h.onUpdate?.({ productId: IAP_PRODUCT_ULTRA, purchaseState: 'purchased', purchaseToken: 'ultra-token' })
    await vi.waitFor(() => expect(h.verify).toHaveBeenCalled())
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.alert).not.toHaveBeenCalled()
  })
})

describe('settling a purchase', () => {
  it('verifies the store token before it finishes the transaction', async () => {
    const order: string[] = []
    h.verify.mockImplementation(async () => {
      order.push('verify')
    })
    h.finish.mockImplementation(async () => {
      order.push('finish')
    })
    const item = { productId: IAP_PRODUCT_PRO, purchaseToken: 'jws-pro' }
    h.pendingIOS.mockResolvedValue([item])
    await recoverPurchases()
    expect(order).toEqual(['verify', 'finish'])
    expect(h.verify).toHaveBeenCalledWith(verifyBody('ios', IAP_PRODUCT_PRO, 'jws-pro'))
    expect(h.finish).toHaveBeenCalledWith({ purchase: item, isConsumable: false })
  })

  it('finishes a credit purchase as a consumable', async () => {
    const item = { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'jws-topup' }
    h.pendingIOS.mockResolvedValue([item])
    await recoverPurchases()
    expect(h.finish).toHaveBeenCalledWith({ purchase: item, isConsumable: true })
  })

  it('restores each owned purchase in order, skips an empty token and settles the rest after one fails', async () => {
    const kept = [
      { productId: IAP_PRODUCT_PRO, purchaseToken: 'jws-pro-r' },
      { productId: IAP_PRODUCT_TOPUP, purchaseToken: null },
      { productId: IAP_PRODUCT_TOPUP, purchaseToken: 'jws-topup-r' },
    ]
    h.available.mockResolvedValue(kept)
    h.verify.mockRejectedValueOnce(new Error('first'))
    usePersonalPurchase().restore()
    await vi.waitFor(() => expect(usePersonalPurchase().pending).toBe(false))
    expect(h.verify).toHaveBeenCalledTimes(2)
    expect(h.finish).toHaveBeenCalledExactlyOnceWith({ purchase: kept[2], isConsumable: true })
    expect(h.alert).toHaveBeenCalledWith(IAP_FAILED_MESSAGE)
  })
})
