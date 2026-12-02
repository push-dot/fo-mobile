import { describe, expect, it } from 'vitest'
import { ApiError, type CompanyVerification } from '@push/api-client'
import {
  companyFailureLine,
  companyVerificationState,
  companyVerificationValue,
  hideCompanyNote,
} from './company-verification'
import { TEST_COPY } from '../__tests__/constants'
import { COMPANY_EMAIL_IN_USE, COMPANY_FREE_MAIL } from '../constants'

const verified: CompanyVerification = {
  email: 'ada@moapay.co.kr',
  emailDomain: 'moapay.co.kr',
  companyName: TEST_COPY.moapay,
  verifiedAt: '2026-11-29T00:00:00.000Z',
  expiresAt: '2027-11-29T00:00:00.000Z',
  expired: false,
  showBadge: true,
}

describe('company verification', () => {
  it('reads none, verified and expired', () => {
    expect(companyVerificationState(null)).toBe('NONE')
    expect(companyVerificationState(verified)).toBe('VERIFIED')
    expect(companyVerificationState({ ...verified, expired: true })).toBe('EXPIRED')
    expect(companyVerificationValue(undefined)).toBe(TEST_COPY.unverified)
    expect(companyVerificationValue(verified)).toBe(TEST_COPY.moapay)
    expect(companyVerificationValue({ ...verified, companyName: null })).toBe('moapay.co.kr')
    expect(companyVerificationValue({ ...verified, expired: true })).toBe(TEST_COPY.expired)
  })

  it('names the company errors and leaves the code errors to the contact line', () => {
    expect(companyFailureLine(new ApiError('x', 'FREE_MAIL_DOMAIN', 422))).toBe(
      COMPANY_FREE_MAIL,
    )
    expect(companyFailureLine(new ApiError('x', 'EMAIL_IN_USE', 409))).toBe(
      COMPANY_EMAIL_IN_USE,
    )
    expect(companyFailureLine(new ApiError('x', 'EMAIL_CODE_INVALID', 400))).toBeNull()
  })

  it('asks for verification in the hide note until it is live', () => {
    expect(hideCompanyNote(true, null)).toBe(
      TEST_COPY.companyVerifyHint,
    )
    expect(hideCompanyNote(true, { ...verified, expired: true })).toBe(
      TEST_COPY.companyVerifyHint,
    )
    expect(hideCompanyNote(true, verified)).toBe(
      TEST_COPY.companyHiddenHint,
    )
    expect(hideCompanyNote(false, verified)).toBeUndefined()
  })
})
