import type { Plan } from './types'

export const IAP_PRODUCT_PRO = 'push.pro.monthly'
export const IAP_PRODUCT_ULTRA = 'push.ultra.monthly'
export const IAP_PRODUCT_TOPUP = 'push.credits.topup'

export const IAP_FAILED_MESSAGE = '결제하지 못했어요. 잠시 후 다시 시도해 주세요.'
export const IAP_ALREADY_OWNED_MESSAGE = '이미 이 플랜을 쓰고 있어요.'
export const PAYMENTS_CLOSED_MESSAGE = '지금은 결제할 수 없어요. 잠시 뒤에 다시 해 주세요.'
export const IAP_OTHER_ACCOUNT_MESSAGE = '다른 계정에 연결된 구독이에요. 그 계정으로 로그인해 주세요.'
export const IAP_DEFERRED_PRO_MESSAGE = '다음 결제일부터 PRO로 바뀌어요.'
export const IAP_CLOSE_LABEL = '닫기'
export const IAP_MISSING_OFFER = 'missing offer'
export const IAP_MISSING_TOKEN = 'missing purchase token'
export const IAP_CLOSE_BUTTONS = [{ text: IAP_CLOSE_LABEL, style: 'cancel' as const }]
export const IAP_CANCEL_MARKERS = ['cancel', 'deferred']
export const IAP_PENDING_CODE = 'pending'
export const IAP_OWNED_MARKERS = ['already', 'own']
export const VERIFY_ERROR_MESSAGES: Readonly<Record<string, string>> = {
  PAYMENTS_DISABLED: PAYMENTS_CLOSED_MESSAGE,
  CONFLICT: IAP_OTHER_ACCOUNT_MESSAGE,
}

export const PLAN_OF_PRODUCT: Readonly<Record<string, Plan>> = { [IAP_PRODUCT_PRO]: 'PRO', [IAP_PRODUCT_ULTRA]: 'ULTRA' }
export const PRODUCT_OF_PLAN = { PRO: IAP_PRODUCT_PRO, ULTRA: IAP_PRODUCT_ULTRA } as const


export const PURCHASE_FLOW_KEY = 'billing.purchase'
