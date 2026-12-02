import { create } from 'zustand'
import type { PhoneDraft, SoftPad, TermsConsent } from './types'
import { toggledAllTerms, uncheckedTerms } from './utils/terms'

const blank = { digits: '', cooldownEndsAt: null }

export const usePhoneAuth = create<PhoneDraft>((set) => ({
  ...blank,
  beginPhone: () => set(blank),
  setDigits: (digits) => set((s) => (digits === s.digits ? s : { digits, cooldownEndsAt: null })),
  setCooldown: (cooldownEndsAt) => set({ cooldownEndsAt }),
  clear: () => set(blank),
}))

export const useTermsConsent = create<TermsConsent>((set) => ({
  checked: uncheckedTerms(),
  toggle: (id) => set((s) => ({ checked: { ...s.checked, [id]: !s.checked[id] } })),
  toggleAll: () => set((s) => ({ checked: toggledAllTerms(s.checked) })),
  agree: (id) => set((s) => ({ checked: { ...s.checked, [id]: true } })),
  reset: () => set({ checked: uncheckedTerms() }),
}))

export const useSoftPad = create<SoftPad>(() => ({ shown: true }))
