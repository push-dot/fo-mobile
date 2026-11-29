import { describe, expect, it } from 'vitest'
import { ApiError, type CompanyVerification } from '@push/api-client'
import { companyBadge } from '../../hub/utils/company-badge'
import {
  companyFailureLine,
  companyVerificationState,
  companyVerificationValue,
  hideCompanyNote,
} from './company-verification'

const verified: CompanyVerification = {
  email: 'ada@moapay.co.kr',
  emailDomain: 'moapay.co.kr',
  companyName: '모아페이',
  verifiedAt: '2026-11-29T00:00:00.000Z',
  expiresAt: '2027-11-29T00:00:00.000Z',
  expired: false,
}

describe('company verification', () => {
  it('reads none, verified and expired', () => {
    expect(companyVerificationState(null)).toBe('NONE')
    expect(companyVerificationState(verified)).toBe('VERIFIED')
    expect(companyVerificationState({ ...verified, expired: true })).toBe('EXPIRED')
    expect(companyVerificationValue(undefined)).toBe('인증 전')
    expect(companyVerificationValue(verified)).toBe('인증됨 · 모아페이')
    expect(companyVerificationValue({ ...verified, companyName: null })).toBe(
      '인증됨 · moapay.co.kr',
    )
    expect(companyVerificationValue({ ...verified, expired: true })).toBe('만료')
  })

  it('names the company errors and leaves the code errors to the contact line', () => {
    expect(companyFailureLine(new ApiError('x', 'FREE_MAIL_DOMAIN', 422))).toBe(
      '회사 메일로만 인증할 수 있어요.',
    )
    expect(companyFailureLine(new ApiError('x', 'EMAIL_IN_USE', 409))).toBe(
      '다른 계정에서 이미 인증한 메일이에요.',
    )
    expect(companyFailureLine(new ApiError('x', 'EMAIL_CODE_INVALID', 400))).toBeNull()
  })

  it('asks for verification in the hide note until it is live', () => {
    expect(hideCompanyNote(true, null)).toBe(
      '회사 메일로 인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있어요.',
    )
    expect(hideCompanyNote(true, { ...verified, expired: true })).toBe(
      '회사 메일로 인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있어요.',
    )
    expect(hideCompanyNote(true, verified)).toBe(
      '지금 다니는 회사 사람에게는 커리어 상태가 보이지 않아요.',
    )
    expect(hideCompanyNote(false, verified)).toBeUndefined()
  })

  it('shows the badge only for a linked company', () => {
    expect(companyBadge({ verifiedCompany: { name: '모아페이' } })).toBe('모아페이 재직 인증')
    expect(companyBadge({ verifiedCompany: null })).toBeNull()
    expect(companyBadge({})).toBeNull()
  })
})
