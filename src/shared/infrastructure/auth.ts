import { needsTerms, type AuthResult } from '@push/api-client'
import * as Crypto from 'expo-crypto'
import { router } from 'expo-router'
import { Platform } from 'react-native'
import { api } from './api-client'
import { isAppleCancel } from './apple-cancel'
import { AUTH_REDIRECT_URI } from './constants'
import { bytesToBase64Url, createPkce } from './pkce'
import { usePhoneAuth } from './phone-auth-store'
import { mockAppleFailing, openAuthSession } from './platform'
import { useSession } from './session-store'

export type SignInOutcome =
  | { kind: 'session' }
  | { kind: 'terms' }
  | { kind: 'phone'; pendingToken: string }
  | { kind: 'cancelled' }
  | { kind: 'failed' }

const applyAuthResult = async (result: AuthResult): Promise<SignInOutcome> => {
  if (!('accessToken' in result)) return { kind: 'phone', pendingToken: result.pendingToken }
  const consent = await api.me.consents(result.accessToken)
  if (needsTerms(consent)) {
    usePhoneAuth.getState().hold(result)
    router.push('/signup-terms')
    return { kind: 'terms' }
  }
  await useSession.getState().set(result)
  return { kind: 'session' }
}

export const signIn = async (provider: 'google' | 'github'): Promise<SignInOutcome> => {
  const { verifier, challenge } = await createPkce()
  const { authorizationUrl } = await api.auth.start(provider, { codeChallenge: challenge, redirectUri: AUTH_REDIRECT_URI })
  const result = await openAuthSession(authorizationUrl, AUTH_REDIRECT_URI)
  if (result.type !== 'success') return { kind: 'cancelled' }
  const code = new URL(result.url).searchParams.get('code')
  if (!code) return { kind: 'failed' }
  return applyAuthResult(await api.auth.exchange({ code, codeVerifier: verifier }))
}

export const signInWithApple = async (): Promise<SignInOutcome> => {
  if (mockAppleFailing()) return { kind: 'failed' }
  if (Platform.OS !== 'ios') return { kind: 'failed' }
  const AppleAuthentication = await import('expo-apple-authentication')
  const raw = bytesToBase64Url(Crypto.getRandomBytes(32))
  const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, raw, {
    encoding: Crypto.CryptoEncoding.HEX,
  })
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
      nonce: hashed,
    })
    if (!credential.identityToken) return { kind: 'failed' }
    const fullName = {
      givenName: credential.fullName?.givenName ?? undefined,
      familyName: credential.fullName?.familyName ?? undefined,
    }
    return applyAuthResult(await api.auth.appleNative({ identityToken: credential.identityToken, nonce: raw, fullName }))
  } catch (error) {
    if (isAppleCancel(error)) return { kind: 'cancelled' }
    return { kind: 'failed' }
  }
}

const appleAuthorizationCode = async (): Promise<string | undefined> => {
  if (Platform.OS !== 'ios') return undefined
  const me = await api.auth.me()
  if (me.provider !== 'apple') return undefined
  const AppleAuthentication = await import('expo-apple-authentication')
  const credential = await AppleAuthentication.signInAsync()
  return credential.authorizationCode ?? undefined
}

export const deleteAccount = async () => {
  const appleCode = await appleAuthorizationCode()
  await api.me.deleteAccount(appleCode ? { appleAuthorizationCode: appleCode } : undefined)
  await useSession.getState().set(null)
}

export const signOut = async () => {
  const { session, set } = useSession.getState()
  if (session?.refreshToken) await api.auth.logout(session.refreshToken).catch(() => undefined)
  await set(null)
}

export const signInWithDevToken = (accessToken: string) =>
  useSession.getState().set({
    accessToken,
    refreshToken: '',
    expiresIn: 0,
    user: { id: 'dev', displayName: '개발자', locale: 'ko' },
  })
