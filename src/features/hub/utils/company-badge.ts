import type { Profile } from '@push/api-client'

export const companyBadge = (p: Pick<Profile, 'verifiedCompany'>) =>
  p.verifiedCompany ? `${p.verifiedCompany.name} 재직 인증` : null
