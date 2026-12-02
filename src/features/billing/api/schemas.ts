import type { StorePlatform, VerifyPurchaseBody } from '../types'

export const verifyBody = (platform: StorePlatform, productId: string, token: string): VerifyPurchaseBody =>
  platform === 'ios'
    ? { platform: 'APP_STORE', productId, signedTransaction: token }
    : { platform: 'GOOGLE_PLAY', productId, purchaseToken: token }
