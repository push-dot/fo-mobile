import type { TERM_DOCUMENTS } from './constants'
import type { LegalBlock as Block, LegalDocument as Document, LegalBlock } from '@push/shared'
import type { ReactNode } from 'react'

export type LoginProvider = 'google' | 'apple' | 'github'

export type OAuthProvider = Exclude<LoginProvider, 'apple'>

export type SignInOutcome = { kind: 'session' } | { kind: 'terms' } | { kind: 'cancelled' } | { kind: 'failed' }

export type TermKey = keyof typeof TERM_DOCUMENTS

export type LegalTab = 'termsOfService' | 'privacyPolicy'

export type OtpResendSlot = 'countdown' | 'resend'

export type OtpError = 'invalid' | 'expired'

export type PhoneAuthFailure =
  | { kind: 'invalid' }
  | { kind: 'expired' }
  | { kind: 'too-many' }
  | { kind: 'cooldown'; retryAfterSec: number }
  | { kind: 'unavailable' }
  | { kind: 'pending-expired' }
  | { kind: 'taken' }
  | { kind: 'unknown' }

export type TermsViewRoute = '/terms-view' | '/(app)/(stack)/terms-view'

export type PhoneDraft = {
  digits: string
  cooldownEndsAt: number | null
  beginPhone: () => void
  setDigits: (digits: string) => void
  setCooldown: (endsAt: number) => void
  clear: () => void
}

export type TermsConsent = {
  checked: Record<string, boolean>
  toggle: (id: string) => void
  toggleAll: () => void
  agree: (id: string) => void
  reset: () => void
}

export type SoftPad = { shown: boolean }

export type SessionChangeListener = (userId: string | null, prevUserId: string | null) => void

export type LegalBlockProps = { block: Block }

export type LegalBodyProps = { children: ReactNode; flex?: boolean }

export type LegalDocumentProps = { document: Document }

export type LegalListProps = { block: Extract<LegalBlock, { kind: 'list' }> }

export type LegalTableProps = { block: Extract<LegalBlock, { kind: 'table' }> }

export type OtpBoxesProps = { value: string; active: number | null; error?: boolean }

export type OtpCellsProps = { value: string; onChange: (next: string) => void; error?: boolean }

export type PhoneFieldProps = { value: string; onChange: (next: string) => void }

export type ProviderButtonProps = {
  label: string
  logo: string
  bg: string
  fg: string
  border?: string
  disabled: boolean
  onPress: () => void
}

export type TermAgreeBarProps = { term: TermKey }

export type TermCheckboxProps = { checked: boolean; size: number }

export type TermRowProps = { label: string; badge: string; required: boolean; checked: boolean; onPress: () => void; onOpen?: () => void }

export type TermsAllRowProps = { checked: boolean; onPress: () => void }

export type TermsConsentFormProps = {
  termsViewRoute: TermsViewRoute
  busy: boolean
  error: string | null
  onSubmit: (marketing: boolean) => void
  onBack?: () => void
  padRows?: boolean
}

export type PhoneVerifyBody = { phone: string; code: string }

export type SaveTermsVars = { accessToken?: string; marketing: boolean }

export type LabeledOption<K extends string = string> = { key: K; label: string }
