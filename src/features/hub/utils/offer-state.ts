import type { Profile, Session } from '@push/api-client'

type ViewerUser = Pick<Session['user'], 'accountType' | 'companyId'> | undefined

export const isCompanyViewer = (user: ViewerUser) =>
  !!user && ((user.accountType !== undefined && user.accountType !== 'PERSONAL') || !!user.companyId)

export const viewerCanOffer = (user: ViewerUser, verified: boolean) => verified || isCompanyViewer(user)

export const offerState = (p: Pick<Profile, 'openToOffers' | 'offered'> | undefined, viewerVerified: boolean) =>
  p?.offered ? 'sent' : !viewerVerified || p?.openToOffers === false ? 'hidden' : 'open'
