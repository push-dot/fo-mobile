import type { Profile } from '@push/api-client'

export const offerState = (p: Pick<Profile, 'openToOffers' | 'offered'> | undefined) =>
  p?.offered ? 'sent' : p?.openToOffers === false ? 'hidden' : 'open'
