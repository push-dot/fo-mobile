import { COMPOSE, PAGE_MODAL_FOOTER_PAD, PAGE_MODAL_MPAGE, PAGE_MODAL_SHEET } from '../constants'
import type { PageModalFrame, PageModalVariant } from '../types'

export const pageModalFrame = (v: PageModalVariant, navInset: number): PageModalFrame => {
  const modalPage = !!v.mpage && v.ios
  const iosSheet = !!v.sheet && v.ios
  const geo = v.white ? COMPOSE : PAGE_MODAL_SHEET
  return {
    modalPage,
    iosSheet,
    top: iosSheet ? geo.top : modalPage ? PAGE_MODAL_MPAGE.top : undefined,
    headerHeight: iosSheet ? geo.header : undefined,
    headerSide: iosSheet ? geo.side : modalPage ? PAGE_MODAL_MPAGE.side : navInset,
    headerBelow: iosSheet ? 0 : modalPage ? PAGE_MODAL_MPAGE.below : v.tight ? 0 : undefined,
    footerSide: modalPage ? PAGE_MODAL_MPAGE.inset : iosSheet ? geo.side : undefined,
    footerPad: iosSheet ? geo.bottom : modalPage ? PAGE_MODAL_MPAGE.inset : v.ios ? PAGE_MODAL_FOOTER_PAD.ios : PAGE_MODAL_FOOTER_PAD.android,
  }
}
