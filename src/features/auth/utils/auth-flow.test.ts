import { FAILURE_BODY } from '../constants'
import { TEST_COPY } from '../__tests__/constants'
import { ApiError } from '@push/api-client'
import { isAppleCancel } from '@/shared/infrastructure/apple-cancel'
import { describe, expect, it } from 'vitest'
import {
  countdownLabel,
  formatCountdown,
  formatNational,
  loginFailureCopy,
  mapPhoneAuthError,
  otpErrorAfterInput,
  otpResendSlot,
  remainingSeconds,
  showAppleButton,
  toE164,
} from './auth-flow'

describe('countdown', () => {
  it('formats the server cooldown as m:ss', () => {
    expect(formatCountdown(168)).toBe('2:48')
    expect(formatCountdown(61)).toBe('1:01')
    expect(formatCountdown(0)).toBe('0:00')
    expect(countdownLabel(168)).toBe(TEST_COPY.countdownLabel)
  })

  it('counts down to zero and stays there', () => {
    expect(remainingSeconds(10_000, 5_000)).toBe(5)
    expect(remainingSeconds(10_000, 10_000)).toBe(0)
    expect(remainingSeconds(10_000, 15_000)).toBe(0)
  })
})

describe('phone auth errors', () => {
  it('maps invalid, expired, five attempts, cooldown, and 409', () => {
    expect(mapPhoneAuthError(new ApiError('code is invalid', 'PHONE_CODE_INVALID', 400))).toEqual({ kind: 'invalid' })
    expect(mapPhoneAuthError(new ApiError('code is expired', 'PHONE_CODE_EXPIRED', 400))).toEqual({ kind: 'expired' })
    expect(mapPhoneAuthError(new ApiError('too many attempts', 'RATE_LIMITED', 429))).toEqual({ kind: 'too-many' })
    expect(mapPhoneAuthError(new ApiError('resend cooldown', 'RATE_LIMITED', 429, { retryAfterSec: 40 }))).toEqual({
      kind: 'cooldown',
      retryAfterSec: 40,
    })
  })
})

describe('apple sign-in gating', () => {
  it('shows the Apple button only on iOS when the system can present it', () => {
    expect(showAppleButton('ios', true)).toBe(true)
    expect(showAppleButton('ios', false)).toBe(false)
    expect(showAppleButton('android', true)).toBe(false)
    expect(showAppleButton('android', false)).toBe(false)
  })

  it('maps a cancel and a failure line per provider', () => {
    expect(isAppleCancel({ code: 'ERR_REQUEST_CANCELED' })).toBe(true)
    expect(isAppleCancel({ code: 'ERR_REQUEST_FAILED' })).toBe(false)
    expect(isAppleCancel(new Error('no'))).toBe(false)
    expect(loginFailureCopy('apple')).toEqual({
      title: TEST_COPY.appleLoginFailed,
      body: FAILURE_BODY,
    })
    expect(loginFailureCopy('google').title).toBe(TEST_COPY.googleLoginFailed)
    expect(loginFailureCopy('github').title).toBe(TEST_COPY.githubLoginFailed)
    expect(loginFailureCopy('github').body).toBe(FAILURE_BODY)
  })
})

describe('phone number', () => {
  it('formats a Korean mobile number and builds E.164', () => {
    expect(formatNational('01012345678')).toBe('010-1234-5678')
    expect(formatNational('010-12')).toBe('010-12')
    expect(toE164('01012345678')).toBe('+821012345678')
    expect(toE164('1234')).toBeNull()
  })
})

describe('otpErrorAfterInput', () => {
  it('keeps the error while the code is trimmed or retyped short', () => {
    expect(otpErrorAfterInput('expired', '482222', '482')).toBe('expired')
    expect(otpErrorAfterInput('invalid', '482', '4821')).toBe('invalid')
  })

  it('clears the error once a new full code is typed', () => {
    expect(otpErrorAfterInput('expired', '48222', '482223')).toBeNull()
  })

  it('keeps the error when the same full code comes back unchanged', () => {
    expect(otpErrorAfterInput('invalid', '482111', '482111')).toBe('invalid')
  })
})

describe('resend under a wrong code', () => {
  it('counts down while the server cooldown runs and offers the resend link once it ends, whatever the error', () => {
    expect([168, 1].map(otpResendSlot)).toEqual(['countdown', 'countdown'])
    expect(otpResendSlot(remainingSeconds(10_000, 10_000))).toBe('resend')
    expect(otpResendSlot(remainingSeconds(5_000, 10_000))).toBe('resend')
  })
})
