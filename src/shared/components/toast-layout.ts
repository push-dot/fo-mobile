import { TOAST_CTA_OFFSET, TOAST_TAB_GAP } from './constants'

export const toastOffsets = (tabBar: number) => ({ tabs: tabBar + TOAST_TAB_GAP, cta: TOAST_CTA_OFFSET }) as const
