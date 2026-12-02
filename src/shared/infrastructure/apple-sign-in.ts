import * as Crypto from 'expo-crypto'
import { Platform } from 'react-native'
import { isAppleCancel } from './apple-cancel'
import { PKCE_BYTES } from './constants'
import { bytesToBase64Url } from './pkce'
import type { AppleCredentialResult } from './types'
import { devOverrides } from './dev-overrides'

const loadAppleAuth = () => import('expo-apple-authentication')

export const requestAppleCredential = async (): Promise<AppleCredentialResult> => {
  if (devOverrides().appleSignInFails()) return { kind: 'failed' }
  if (Platform.OS !== 'ios') return { kind: 'failed' }
  const AppleAuthentication = await loadAppleAuth()
  const nonce = bytesToBase64Url(Crypto.getRandomBytes(PKCE_BYTES))
  const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce, {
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
    return {
      kind: 'credential',
      credential: {
        identityToken: credential.identityToken,
        nonce,
        fullName: {
          givenName: credential.fullName?.givenName ?? undefined,
          familyName: credential.fullName?.familyName ?? undefined,
        },
      },
    }
  } catch (error) {
    return isAppleCancel(error) ? { kind: 'cancelled' } : { kind: 'failed' }
  }
}

export const requestAppleAuthorizationCode = async (): Promise<string | undefined> => {
  if (Platform.OS !== 'ios') return undefined
  const AppleAuthentication = await loadAppleAuth()
  const credential = await AppleAuthentication.signInAsync()
  return credential.authorizationCode ?? undefined
}

export const isAppleSignInAvailable = async () => {
  if (Platform.OS !== 'ios') return false
  return (await loadAppleAuth()).isAvailableAsync().catch(() => false)
}
