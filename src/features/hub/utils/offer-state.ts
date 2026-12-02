import type { Profile } from '@push/api-client'
import type { OfferState, ViewerUser } from '../types'

export const isCompanyViewer = (user: ViewerUser) =>
  !!user && ((user.accountType !== undefined && user.accountType !== 'PERSONAL') || !!user.companyId)

export const viewerCanOffer = (user: ViewerUser, verified: boolean) => verified || isCompanyViewer(user)

export const offerState = (p: Pick<Profile, 'openToOffers' | 'offered'> | undefined, viewerVerified: boolean): OfferState =>
  p?.offered ? 'sent' : !viewerVerified || p?.openToOffers === false ? 'hidden' : 'open'
