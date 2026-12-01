import type { Session } from '@push/api-client'
import { create } from 'zustand'

export type LoginProvider = 'google' | 'apple' | 'github'

type PhoneDraft = {
  digits: string
  cooldownEndsAt: number | null
  held: Session | null
  beginPhone: () => void
  setDigits: (digits: string) => void
  setCooldown: (endsAt: number) => void
  hold: (session: Session) => void
  clear: () => void
}

const blank = {
  digits: '',
  cooldownEndsAt: null,
  held: null as Session | null,
}

export const usePhoneAuth = create<PhoneDraft>((set) => ({
  ...blank,
  beginPhone: () => set(blank),
  setDigits: (digits) => set((s) => (digits === s.digits ? s : { digits, cooldownEndsAt: null })),
  setCooldown: (cooldownEndsAt) => set({ cooldownEndsAt }),
  hold: (held) => set({ held }),
  clear: () => set(blank),
}))
