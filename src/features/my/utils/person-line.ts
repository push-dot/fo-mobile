import type { OfferPerson } from '../types'

export const personLine = (who: Pick<OfferPerson, 'companyName' | 'headline'>) =>
  [who.companyName, who.headline].filter(Boolean).join(' · ')
