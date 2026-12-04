import type { Offer } from '@push/api-client'
import { offerMenu, offerMenuKeys, otherParty, type OfferMenuToast } from '@push/shared'
import type { MenuSection } from '@/shared/components'
import type { ToastInput } from '@/shared/stores/types'
import { BLOCK_CONFIRM, OFFER_ACTIONS, OFFER_TOAST_BOTTOM, OFFER_UNDO } from '../constants'
import type { OfferBox, OfferMenuSectionDeps } from '../types'
import { blockTitle } from './labels'
import { LOCALE } from '@/shared/i18n'

export const hasBottomBar = (o: Offer, box: OfferBox) => o.status === 'ACCEPTED' || (box === 'received' && (o.status === 'SENT' || o.status === 'READ'))

export const offerToast = (offer: Offer, box: OfferBox, { kind, message, undo }: OfferMenuToast): ToastInput => ({
  message,
  ...(kind === 'failed' ? { tone: 'error' as const } : {}),
  ...(undo ? { action: { label: OFFER_UNDO, onPress: undo } } : {}),
  bottom: kind === 'reported' && hasBottomBar(offer, box) ? OFFER_TOAST_BOTTOM.bar : OFFER_TOAST_BOTTOM.plain,
})

const blockConfirm = (name: string) => ({ ...BLOCK_CONFIRM, title: blockTitle(name) })

export const offerMenuSections = (offer: Offer, box: OfferBox, d: OfferMenuSectionDeps): MenuSection[] => {
  const run = offerMenu(offer, box, { ...d, locale: LOCALE, toast: (t) => d.toast(offerToast(offer, box, t)) })
  const who = otherParty(offer, box)
  const press = {
    profile: () => d.profile(who.id),
    archive: () => void run.archive(),
    unarchive: () => void run.unarchive(),
    report: () => void run.report(),
    block: () => d.confirm({ ...blockConfirm(who.displayName), danger: true, onConfirm: () => void run.block() }),
  }
  return offerMenuKeys(offer, box).map((keys, i) => ({
    key: i ? 'harm' : 'keep',
    actions: keys.map((key) => ({ key, ...OFFER_ACTIONS[key], onPress: press[key] })),
  }))
}
