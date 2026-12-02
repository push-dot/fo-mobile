import type { Consent } from '@push/api-client'

export type ConsentModalRequest = {
  title: string
  body: string
  agree: string
  onAgree: () => void
  onLater?: () => void
  onDismiss?: () => void
}

export type ConsentCopy = Pick<ConsentModalRequest, 'title' | 'body' | 'agree'>

export type ConsentExits = Pick<ConsentModalRequest, 'onAgree' | 'onLater' | 'onDismiss'>

export type ReferenceConsentAccess = {
  ensure: () => Promise<ReferenceConsentFlags | null>
  grant: () => Promise<unknown>
}

export type ConsentCallbacks<T> = { onSuccess?: (data: T) => void; onError?: (error: unknown) => void }

export type Consents = Consent

export type ReferenceConsentFlags = { referenceData: boolean }

export type ReferenceToggleHandlers = { granted: () => void; turnedOff: () => void }

export type ConsentModalState = { request: ConsentModalRequest | null }
