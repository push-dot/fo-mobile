import { ApiError } from '@push/api-client'
import type { LoginProvider, OtpResendSlot, PhoneAuthFailure } from '../types'
import {
  COOLDOWN_FALLBACK_SEC,
  COUNTDOWN_SUFFIX,
  COUNTRY_CODE,
  COUNTRY_PREFIX,
  FAILURE_BODY,
  KOREAN_MOBILE,
  LOGIN_FAILED_SUFFIX,
  NATIONAL_DIGITS,
  NON_DIGIT,
  OAUTH_CODE_PARAM,
  OTP_LENGTH,
  PENDING_EXPIRED,
  PHONE_TAKEN,
  PHONE_UNAVAILABLE,
  PROVIDER_LABEL,
  SECOND_MS,
  TRY_AGAIN,
  OTP_TIMER,
  PHONE_FORMAT,
} from '../constants'

export const formatCountdown = (totalSeconds: number) => {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(seconds / OTP_TIMER.secondsPerMinute)
  const rest = seconds % OTP_TIMER.secondsPerMinute
  return `${minutes}:${String(rest).padStart(OTP_TIMER.secondsWidth, '0')}`
}

export const countdownLabel = (totalSeconds: number) => `${formatCountdown(totalSeconds)}${COUNTDOWN_SUFFIX}`

export const otpDigits = (value: string) => value.replace(NON_DIGIT, '').slice(0, OTP_LENGTH)

export const isOtpComplete = (code: string) => code.length === OTP_LENGTH && otpDigits(code) === code

export const otpErrorAfterInput = <E>(error: E | null, prev: string, next: string) => (next.length === OTP_LENGTH && next !== prev ? null : error)

export const otpResendSlot = (remainingSec: number): OtpResendSlot => (remainingSec > 0 ? 'countdown' : 'resend')

export const remainingSeconds = (endsAtMs: number, nowMs: number) => Math.max(0, Math.ceil((endsAtMs - nowMs) / SECOND_MS))

export const cooldownEnd = (nowMs: number, seconds: number) => nowMs + seconds * SECOND_MS

export const mapPhoneAuthError = (error: unknown): PhoneAuthFailure => {
  if (!(error instanceof ApiError)) return { kind: 'unknown' }
  if (error.code === 'PHONE_CODE_INVALID') return { kind: 'invalid' }
  if (error.code === 'PHONE_CODE_EXPIRED') return { kind: 'expired' }
  if (error.code === 'RATE_LIMITED' && error.message === 'too many attempts') return { kind: 'too-many' }
  if (error.code === 'RATE_LIMITED') {
    const retryAfterSec = Number(error.details?.retryAfterSec)
    return { kind: 'cooldown', retryAfterSec: Number.isFinite(retryAfterSec) && retryAfterSec > 0 ? retryAfterSec : COOLDOWN_FALLBACK_SEC }
  }
  if (error.code === 'PHONE_TAKEN') return { kind: 'taken' }
  if (error.code === 'NOT_CONFIGURED') return { kind: 'unavailable' }
  if (error.code === 'TOKEN_EXPIRED' || error.code === 'UNAUTHENTICATED') return { kind: 'pending-expired' }
  return { kind: 'unknown' }
}

export const showAppleButton = (platform: string, available: boolean) => platform === 'ios' && available

export const loginFailureCopy = (provider: LoginProvider) => ({
  title: `${PROVIDER_LABEL[provider]}${LOGIN_FAILED_SUFFIX}`,
  body: FAILURE_BODY,
})

export const nationalDigits = (value: string) => value.replace(NON_DIGIT, '').slice(0, NATIONAL_DIGITS)

export const formatNational = (value: string) => {
  const digits = nationalDigits(value)
  const { headDigits: head, midEnd: mid } = PHONE_FORMAT
  if (digits.length <= head) return digits
  if (digits.length <= mid) return `${digits.slice(0, head)}-${digits.slice(head)}`
  return `${digits.slice(0, head)}-${digits.slice(head, mid)}-${digits.slice(mid)}`
}

export const toE164 = (value: string) => {
  const digits = nationalDigits(value)
  if (!KOREAN_MOBILE.test(digits)) return null
  return `${COUNTRY_CODE}${digits.slice(1)}`
}

export const fromE164 = (phone: string) => formatNational(`0${phone.replace(COUNTRY_PREFIX, '')}`)

export const nextPhoneDigits = (digits: string, typed: string) => {
  const incoming = nationalDigits(typed)
  return incoming === digits && typed.length < formatNational(digits).length ? digits.slice(0, -1) : incoming
}

export const oauthCode = (url: string) => new URL(url).searchParams.get(OAUTH_CODE_PARAM)

export const phoneFailureLine = (failure: PhoneAuthFailure) => {
  if (failure.kind === 'unavailable') return PHONE_UNAVAILABLE
  if (failure.kind === 'taken') return PHONE_TAKEN
  if (failure.kind === 'pending-expired') return PENDING_EXPIRED
  return TRY_AGAIN
}
