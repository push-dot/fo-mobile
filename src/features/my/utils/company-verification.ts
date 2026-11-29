import { ApiError, type CompanyVerification } from '@push/api-client'
import { COMPANY_EMAIL_IN_USE, COMPANY_FREE_MAIL } from '../constants'

export type CompanyVerificationState = 'NONE' | 'VERIFIED' | 'EXPIRED'

export const companyVerificationState = (
  v: CompanyVerification | null | undefined,
): CompanyVerificationState => (!v ? 'NONE' : v.expired ? 'EXPIRED' : 'VERIFIED')

export const companyVerificationValue = (v: CompanyVerification | null | undefined) => {
  const state = companyVerificationState(v)
  if (state === 'NONE') return '인증 전'
  if (state === 'EXPIRED') return '만료'
  return `인증됨 · ${v!.companyName ?? v!.emailDomain}`
}

const dot = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export const companyVerificationPeriod = (v: CompanyVerification) =>
  `${dot(v.verifiedAt)} 인증 · ${dot(v.expiresAt)}까지`

export const companyFailureLine = (error: unknown) => {
  if (error instanceof ApiError && error.code === 'FREE_MAIL_DOMAIN') return COMPANY_FREE_MAIL
  if (error instanceof ApiError && error.code === 'EMAIL_IN_USE') return COMPANY_EMAIL_IN_USE
  return null
}

export const hideCompanyNote = (on: boolean, v: CompanyVerification | null | undefined) => {
  if (companyVerificationState(v) !== 'VERIFIED')
    return '회사 메일로 인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있어요.'
  return on ? '지금 다니는 회사 사람에게는 커리어 상태가 보이지 않아요.' : undefined
}
