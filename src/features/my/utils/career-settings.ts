import type { CompanyVerification } from '@push/api-client'
import type { CareerSpan } from '../types'
import { companyVerificationState } from './company-verification'

export const hiddenCompany = (verification: CompanyVerification | null | undefined, careers: CareerSpan[] | undefined) => {
  const verified = companyVerificationState(verification) === 'VERIFIED'
  return { verified, company: (verified ? verification?.companyName : null) ?? careers?.find((x) => !x.endedOn)?.company ?? '' }
}
