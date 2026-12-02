export type StorePlatform = 'ios' | 'android'

export type StorePurchase = {
  productId: string
  purchaseToken?: string | null
  purchaseState?: 'pending' | 'purchased' | 'unknown'
}

export type PurchaseFeedback = {
  kind: 'cancelled' | 'failed' | 'already-owned'
  message?: string
}

export type SubscriptionProduct = {
  id: string
  subscriptionOffers?: { offerTokenAndroid?: string | null }[] | null
}

export type Plan = 'PRO' | 'ULTRA'

export type ServerPlan = Plan | 'FREE'

export type ProductType = 'in-app' | 'subs'

export type OwnedPurchase = StorePurchase & { isAcknowledgedAndroid?: boolean | null }

export type PlanReplacement = {
  purchaseToken: string
  subscriptionProductReplacementParams: { oldProductId: string; replacementMode: 'deferred' | 'charge-prorated-price' }
}

export type PurchaseNotify = (message: string) => void

export type VerifyPurchaseBody = {
  platform: 'APP_STORE' | 'GOOGLE_PLAY'
  productId: string
  signedTransaction?: string
  purchaseToken?: string
}

export type SettleDeps<T extends StorePurchase> = {
  platform: StorePlatform
  verify: (body: VerifyPurchaseBody) => Promise<unknown>
  finish: (purchase: T, isConsumable: boolean) => Promise<unknown>
}

export type PurchaseContext = {
  notify: PurchaseNotify
  verify: (body: VerifyPurchaseBody) => Promise<unknown>
  refresh: () => void
  recover: () => Promise<string[]>
  flow: PurchaseFlow
}

export type PurchaseFlow = { sku: string | null; deferring: boolean }

export type PurchaseStoreState = { pending: boolean }

export type PaymentsStatus = { paymentsEnabled?: boolean }
