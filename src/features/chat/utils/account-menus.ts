import type { Tone } from '@push/api-client'
import { TONES } from '@/features/my'
import type { MenuAction } from '@/shared/components'
import { PERCENT_MAX, TONE_AS_IS, TONE_COPY } from '../constants'
import type { Account, RoleProfile, ToneOption } from '../types'

export const toneMenu = (current: Tone | undefined, onPick: (tone: Tone) => void): MenuAction[] =>
  TONES.map((t) => ({ key: t.key, label: t.label, selected: t.key === (current ?? TONE_AS_IS), onPress: () => onPick(t.key) }))

export const usagePercent = (credits: Account['credits'] | undefined) =>
  credits && credits.total > 0 ? Math.min(PERCENT_MAX, Math.max(0, Math.round((credits.used / credits.total) * PERCENT_MAX))) : null

export const toneLabel = (tone?: ToneOption) => (tone && tone.key !== TONE_AS_IS ? `${tone.label} ${TONE_COPY.suffix}` : TONE_COPY.asIs)

export const currentRole = (profile?: RoleProfile) =>
  profile?.careers.find((c) => !c.endedOn)?.role ?? profile?.headline
