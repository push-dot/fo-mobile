import { ApiError, type CompanyVerification } from '@push/api-client'
import { COMPANY_ERROR_LINES, MY_TEXT as T, DATE_PART_WIDTH } from '../constants'
import type { CompanyVerificationState } from '../types'

export const companyVerificationState = (
  v: CompanyVerification | null | undefined,
): CompanyVerificationState => (!v ? 'NONE' : v.expired ? 'EXPIRED' : 'VERIFIED')

export const companyVerificationValue = (v: CompanyVerification | null | undefined) => {
  const state = companyVerificationState(v)
  if (state === 'NONE') return T.unverified
  if (state === 'EXPIRED') return T.expired
  return v!.companyName ?? v!.emailDomain
}

const dot = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(DATE_PART_WIDTH, '0')}.${String(d.getDate()).padStart(DATE_PART_WIDTH, '0')}`
}

export const companyVerificationPeriod = (v: CompanyVerification) =>
  `${dot(v.verifiedAt)}${T.verifiedOn}${dot(v.expiresAt)}${T.until}`

export const companyFailureLine = (error: unknown) => (error instanceof ApiError ? (COMPANY_ERROR_LINES[error.code] ?? null) : null)

export const hideCompanyNote = (on: boolean, v: CompanyVerification | null | undefined) => {
  if (companyVerificationState(v) !== 'VERIFIED')
    return T.hideNoteUnverified
  return on ? T.hideNoteOn : undefined
}
