import type { Session } from '@push/api-client'
import type { DocumentPickerAsset } from 'expo-document-picker'
import type { Purchase } from 'expo-iap'
import type { ImagePickerAsset } from 'expo-image-picker'

export type PushOpen = { id: string; data: unknown }

export type StoredSession = Session & { expiresAt?: number }

export type AppleCredential = {
  identityToken: string
  nonce: string
  fullName: { givenName?: string; familyName?: string }
}

export type AppleCredentialResult = { kind: 'credential'; credential: AppleCredential } | { kind: 'cancelled' } | { kind: 'failed' }

export type DevOverrides = {
  fetch: () => typeof fetch | undefined
  chatTransport: () => object | undefined
  warmWebView: () => boolean
  appleSignInFails: () => boolean
  uploadFails: () => boolean
  uploadHeldAt: () => number | undefined
  takeDocument: () => DocumentPickerAsset[] | null
  takeImage: () => ImagePickerAsset[] | null
  webEnv: () => Record<string, unknown>
  webScript: () => string
  resumeDraft: (sourceId: string) => Promise<unknown> | undefined
}

export type IapPurchase = Purchase

export type IapHandlers = { onPurchase: (purchase: Purchase) => void; onError: (code?: string) => void }

export type IapState = { handlers: IapHandlers | null; connecting: Promise<unknown> | null }

export type PersistGate = {
  bumpGeneration: () => void
  currentGeneration: () => number
  currentOwner: () => string | null | undefined
}

export type SessionState = {
  session: StoredSession | null
  ready: boolean
  load: () => Promise<void>
  set: (s: Session | null) => Promise<void>
}

export type PendingSessionState = {
  session: Session | null
  hold: (session: Session) => void
  clear: () => void
}

export type SessionClearing = () => void | Promise<void>

export type ErrorWithCode = { code?: unknown }

export type LazySource<T> = { step: (emit: (value: T) => void) => Promise<boolean>; close?: () => unknown }

export type LazyIterableState<T> = { done: boolean; run?: LazySource<T> }

export type SessionCandidate = { accessToken?: unknown; user?: { id?: unknown } }
