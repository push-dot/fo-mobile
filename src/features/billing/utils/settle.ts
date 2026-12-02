import { ApiError } from '@push/api-client'
import {
  IAP_ALREADY_OWNED_MESSAGE,
  IAP_CANCEL_MARKERS,
  IAP_FAILED_MESSAGE,
  IAP_OWNED_MARKERS,
  IAP_PENDING_CODE,
  IAP_PRODUCT_TOPUP,
  IAP_PRODUCT_ULTRA,
  PLAN_OF_PRODUCT,
  VERIFY_ERROR_MESSAGES,
} from '../constants'
import type { OwnedPurchase, PaymentsStatus, PlanReplacement, PurchaseFeedback, ServerPlan, StorePurchase, SubscriptionProduct } from '../types'

export const isConsumable = (productId: string) => productId === IAP_PRODUCT_TOPUP

export const androidOfferToken = (products: SubscriptionProduct[] | null | undefined, sku: string) =>
  products?.find((item) => item.id === sku)?.subscriptionOffers?.find((offer) => offer.offerTokenAndroid)?.offerTokenAndroid ?? null

export const outcomeFromCode = (code: string | undefined): PurchaseFeedback => {
  const value = (code ?? '').toLowerCase()
  if (IAP_CANCEL_MARKERS.some((marker) => value.includes(marker)) || value === IAP_PENDING_CODE) return { kind: 'cancelled' }
  if (IAP_OWNED_MARKERS.every((marker) => value.includes(marker))) return { kind: 'already-owned', message: IAP_ALREADY_OWNED_MESSAGE }
  return { kind: 'failed', message: IAP_FAILED_MESSAGE }
}

export const paymentsOpen = (status: PaymentsStatus | undefined) => status !== undefined && status.paymentsEnabled !== false

export const verifyFailedMessage = (error: unknown) =>
  error instanceof ApiError ? (VERIFY_ERROR_MESSAGES[error.code] ?? IAP_FAILED_MESSAGE) : IAP_FAILED_MESSAGE

export const errorCode = (error: unknown) => (error && typeof error === 'object' && 'code' in error ? String(error.code) : undefined)

export const isPlanProduct = (productId: string) => productId in PLAN_OF_PRODUCT

export const ownedOtherPlan = <T extends StorePurchase>(purchases: T[], sku: string) =>
  purchases.find((p) => p.productId !== sku && isPlanProduct(p.productId) && p.purchaseState !== 'pending' && p.purchaseToken)

export const ownedByOtherAccount = (owned: StorePurchase | undefined, serverPlan: ServerPlan | undefined) =>
  Boolean(owned) && PLAN_OF_PRODUCT[owned!.productId] !== serverPlan

export const defersPlanChange = (owned: StorePurchase | undefined, sku: string) => Boolean(owned) && sku !== IAP_PRODUCT_ULTRA

export const planReplacement = (owned: StorePurchase | undefined, sku: string): PlanReplacement | undefined =>
  owned?.purchaseToken
    ? {
        purchaseToken: owned.purchaseToken,
        subscriptionProductReplacementParams: {
          oldProductId: owned.productId,
          replacementMode: defersPlanChange(owned, sku) ? 'deferred' : 'charge-prorated-price',
        },
      }
    : undefined

export const androidSubsRequest = (sku: string, offerToken: string, replacement: PlanReplacement | undefined) => ({
  type: 'subs' as const,
  request: { google: { skus: [sku], subscriptionOffers: [{ sku, offerToken }], ...replacement } },
})

export const iosSubsRequest = (sku: string) => ({ type: 'subs' as const, request: { apple: { sku } } })

export const productRequest = (sku: string) => ({ type: 'in-app' as const, request: { apple: { sku }, google: { skus: [sku] } } })

export const unsettledAndroid = <T extends StorePurchase>(purchases: T[]) =>
  purchases.filter(
    (purchase) => purchase.purchaseState !== 'pending' && (purchase as T & OwnedPurchase).isAcknowledgedAndroid === false,
  )

export const recoversTopUp = (outcome: PurchaseFeedback, sku: string | null) => outcome.kind === 'already-owned' && sku === IAP_PRODUCT_TOPUP

export const recoveredTopUp = (settled: string[]) => settled.includes(IAP_PRODUCT_TOPUP)

export const showsDeferredNotice = (deferring: boolean, productId: string) => deferring && isPlanProduct(productId)
