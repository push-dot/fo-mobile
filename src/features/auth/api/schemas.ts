import type { SignupTermsInput } from '@push/api-client'
import type { AppleCredential } from '@/shared/infrastructure'
import { TERMS_VERSION } from '../constants'

export const toTermsBody = (marketing: boolean): SignupTermsInput => ({ age14: true, serviceTerms: true, privacy: true, marketing, termsVersion: TERMS_VERSION })

export const toAppleNativeBody = ({ identityToken, nonce, fullName }: AppleCredential) => ({ identityToken, nonce, fullName })
