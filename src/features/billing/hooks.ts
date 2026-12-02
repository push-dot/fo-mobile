import { useEffect, useEffectEvent } from 'react'
import { Alert } from 'react-native'
import { useSessionUserId } from '@/features/auth'
import {
  iapAvailablePurchases,
  iapClaim,
  iapConnect,
  iapEnsureConnected,
  iapFinish,
  iapPendingTransactionsIOS,
  iapPlatform,
  iapRelease,
  iapRequestPurchase,
  iapRestorePurchases,
  iapSubscriptionProducts,
  type IapHandlers,
  type IapPurchase,
} from '@/shared/infrastructure'
import { usePurchaseRecovery, useRefreshAccount, useVerifyPurchase } from './api/hooks'
import { verifyBody } from './api/schemas'
import {
  IAP_CLOSE_BUTTONS,
  IAP_DEFERRED_PRO_MESSAGE,
  IAP_FAILED_MESSAGE,
  IAP_MISSING_OFFER,
  IAP_MISSING_TOKEN,
  IAP_OTHER_ACCOUNT_MESSAGE,
  IAP_PRODUCT_TOPUP,
  PRODUCT_OF_PLAN,
  PURCHASE_FLOW_KEY,
} from './constants'
import { useFlowState } from '@/shared/hooks/use-flow-state'
import { usePurchaseStore } from './stores'
import type {
  Plan,
  ProductType,
  PurchaseContext,
  PurchaseFlow,
  PurchaseNotify,
  ServerPlan,
  SettleDeps,
  StorePlatform,
  StorePurchase,
  SubscriptionProduct,
} from './types'
import {
  androidOfferToken,
  androidSubsRequest,
  defersPlanChange,
  errorCode,
  iosSubsRequest,
  isConsumable,
  outcomeFromCode,
  ownedByOtherAccount,
  ownedOtherPlan,
  planReplacement,
  productRequest,
  recoveredTopUp,
  recoversTopUp,
  showsDeferredNotice,
  unsettledAndroid,
  verifyFailedMessage,
} from './utils'

const newPurchaseFlow = (): PurchaseFlow => ({ sku: null, deferring: false })

const settlePurchase = async <T extends StorePurchase>(purchase: T, deps: SettleDeps<T>) => {
  const token = purchase.purchaseToken
  if (!token) throw new Error(IAP_MISSING_TOKEN)
  await deps.verify(verifyBody(deps.platform, purchase.productId, token))
  await deps.finish(purchase, isConsumable(purchase.productId))
}

const settleRestored = async <T extends StorePurchase>(purchases: T[], deps: SettleDeps<T>) => {
  const errors: unknown[] = []
  for (const purchase of purchases) {
    if (!purchase.purchaseToken) continue
    await settlePurchase(purchase, deps).catch((error: unknown) => errors.push(error))
  }
  if (errors.length) throw errors[0]
}

const settleDeps = (ctx: PurchaseContext) => ({
  platform: iapPlatform(),
  verify: ctx.verify,
  finish: iapFinish,
})

const setPending = (pending: boolean) => usePurchaseStore.setState({ pending })

const fail = (ctx: PurchaseContext, message: string) => {
  if (!usePurchaseStore.getState().pending) return
  setPending(false)
  ctx.notify(message)
}

const report = (ctx: PurchaseContext, code?: string) => {
  ctx.flow.deferring = false
  const outcome = outcomeFromCode(code)
  if (outcome.kind === 'cancelled') return setPending(false)
  if (recoversTopUp(outcome, ctx.flow.sku)) {
    if (!usePurchaseStore.getState().pending) return
    void ctx.recover().then((settled) => (recoveredTopUp(settled) ? setPending(false) : fail(ctx, IAP_FAILED_MESSAGE)))
    return
  }
  fail(ctx, outcome.message ?? IAP_FAILED_MESSAGE)
}

const accept = async (ctx: PurchaseContext, purchase: IapPurchase) => {
  if (purchase.purchaseState === 'pending') return setPending(false)
  if (!purchase.purchaseToken) return fail(ctx, IAP_FAILED_MESSAGE)
  if (!iapClaim(purchase.purchaseToken)) return
  const deferred = showsDeferredNotice(ctx.flow.deferring, purchase.productId)
  if (deferred) ctx.flow.deferring = false
  try {
    await settlePurchase(purchase, settleDeps(ctx))
    ctx.refresh()
    if (deferred) ctx.notify(IAP_DEFERRED_PRO_MESSAGE)
  } catch (error) {
    fail(ctx, verifyFailedMessage(error))
  } finally {
    iapRelease(purchase.purchaseToken)
    setPending(false)
  }
}

const handlersOf = (ctx: PurchaseContext): IapHandlers => ({
  onPurchase: (purchase) => {
    void accept(ctx, purchase)
  },
  onError: (code) => report(ctx, code),
})

const requestPlanAndroid = async (ctx: PurchaseContext, sku: string, serverPlan: ServerPlan | undefined) => {
  const products = await iapSubscriptionProducts(sku)
  const token = androidOfferToken(Array.isArray(products) ? (products as SubscriptionProduct[]) : [], sku)
  if (!token) throw new Error(IAP_MISSING_OFFER)
  const owned = ownedOtherPlan(await iapAvailablePurchases(), sku)
  if (ownedByOtherAccount(owned, serverPlan)) return fail(ctx, IAP_OTHER_ACCOUNT_MESSAGE)
  ctx.flow.deferring = defersPlanChange(owned, sku)
  await iapRequestPurchase(androidSubsRequest(sku, token, planReplacement(owned, sku)))
}

const requestPlanIos = async (_ctx: PurchaseContext, sku: string) => {
  await iapRequestPurchase(iosSubsRequest(sku))
}

const PLAN_REQUESTS: Record<StorePlatform, typeof requestPlanAndroid> = { android: requestPlanAndroid, ios: requestPlanIos }

const PURCHASE_REQUESTS: Record<ProductType, typeof requestPlanAndroid> = {
  'in-app': async (_ctx, sku) => {
    await iapRequestPurchase(productRequest(sku))
  },
  subs: (ctx, sku, serverPlan) => PLAN_REQUESTS[iapPlatform()](ctx, sku, serverPlan),
}

const buy = async (ctx: PurchaseContext, sku: string, type: ProductType, serverPlan?: ServerPlan) => {
  if (usePurchaseStore.getState().pending) return
  setPending(true)
  ctx.flow.sku = sku
  ctx.flow.deferring = false
  try {
    await iapConnect(handlersOf(ctx))
    await PURCHASE_REQUESTS[type](ctx, sku, serverPlan)
  } catch (error) {
    report(ctx, errorCode(error))
  }
}

const restoreAll = async (ctx: PurchaseContext) => {
  const fresh: IapPurchase[] = []
  try {
    await iapConnect(handlersOf(ctx))
    await iapRestorePurchases()
    const purchases = await iapAvailablePurchases()
    for (const purchase of purchases ?? []) {
      if (iapClaim(purchase.purchaseToken)) fresh.push(purchase)
    }
    await settleRestored(fresh, settleDeps(ctx))
  } catch (error) {
    fail(ctx, verifyFailedMessage(error))
  } finally {
    fresh.forEach((purchase) => iapRelease(purchase.purchaseToken))
    ctx.refresh()
    setPending(false)
  }
}

const settleQuietly = async (ctx: PurchaseContext, purchase: IapPurchase) => {
  if (!iapClaim(purchase.purchaseToken)) return false
  try {
    await settlePurchase(purchase, settleDeps(ctx))
    return true
  } catch {
    return false
  } finally {
    iapRelease(purchase.purchaseToken)
  }
}

const UNSETTLED: Record<StorePlatform, () => Promise<IapPurchase[]>> = {
  ios: () => iapPendingTransactionsIOS(),
  android: async () => unsettledAndroid(await iapAvailablePurchases()),
}

const silent: PurchaseNotify = () => undefined

const settleUnsettled = async (ctx: PurchaseContext, settled: string[]) => {
  await iapEnsureConnected(handlersOf(ctx))
  for (const purchase of await UNSETTLED[iapPlatform()]()) {
    if (await settleQuietly(ctx, purchase)) settled.push(purchase.productId)
  }
}

const recoverOnce = async (ctx: PurchaseContext) => {
  const settled: string[] = []
  await settleUnsettled(ctx, settled).catch(() => undefined)
  if (settled.length) ctx.refresh()
  return settled
}

const purchaseActions = (ctx: PurchaseContext) => ({
  buyPlan: (plan: Plan, serverPlan: ServerPlan | undefined) => {
    void buy(ctx, PRODUCT_OF_PLAN[plan], 'subs', serverPlan)
  },
  buyCredits: () => {
    void buy(ctx, IAP_PRODUCT_TOPUP, 'in-app')
  },
  restore: () => {
    if (usePurchaseStore.getState().pending) return
    setPending(true)
    void restoreAll(ctx)
  },
})

const usePurchaseContext = (notify: PurchaseNotify): PurchaseContext => {
  const verify = useVerifyPurchase().mutateAsync
  const refresh = useRefreshAccount()
  const fetchRecovery = usePurchaseRecovery()
  const flow = useFlowState(PURCHASE_FLOW_KEY, newPurchaseFlow)
  const quiet: PurchaseContext = { notify: silent, verify, refresh, flow, recover: () => fetchRecovery(() => recoverOnce(quiet)) }
  return { ...quiet, notify }
}

const alertNotify: PurchaseNotify = (message) => Alert.alert(message, undefined, IAP_CLOSE_BUTTONS)

export const usePurchaseActions = (notify: PurchaseNotify) => purchaseActions(usePurchaseContext(notify))

export const usePersonalPurchase = () => ({ pending: usePurchaseStore((s) => s.pending), ...usePurchaseActions(alertNotify) })

export const usePurchaseRecover = () => usePurchaseContext(silent).recover

export const useRecoverPurchases = () => {
  const recover = usePurchaseRecover()
  const userId = useSessionUserId()
  const onSignedIn = useEffectEvent(() => void recover())
  useEffect(() => {
    if (userId) onSignedIn()
  }, [userId])
}
