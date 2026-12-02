import { api, type AppleCredential } from '@/shared/infrastructure'
import { AUTH_REDIRECT_URI } from '../constants'
import type { OAuthProvider, PhoneVerifyBody } from '../types'
import { toAppleNativeBody, toTermsBody } from './schemas'

export const sendPhoneCode = (phone: string) => api.auth.phoneSend(phone)

export const verifyPhoneCode = (body: PhoneVerifyBody) => api.auth.phoneVerify(body)

export const readConsents = (accessToken: string) => api.me.consents(accessToken)

export const saveTerms = (accessToken: string | undefined, marketing: boolean) =>
  api.me.updateTerms(toTermsBody(marketing), accessToken)

export const startOAuth = (provider: OAuthProvider, codeChallenge: string) =>
  api.auth.start(provider, { codeChallenge, redirectUri: AUTH_REDIRECT_URI })

export const exchangeOAuthCode = (code: string, codeVerifier: string) => api.auth.exchange({ code, codeVerifier })

export const exchangeAppleCredential = (credential: AppleCredential) => api.auth.appleNative(toAppleNativeBody(credential))

export const fetchAuthProvider = async () => (await api.auth.me()).provider

export const requestAccountDeletion = (appleAuthorizationCode?: string) =>
  api.me.deleteAccount(appleAuthorizationCode ? { appleAuthorizationCode } : undefined)

export const revokeRefreshToken = (refreshToken: string) => api.auth.logout(refreshToken)
