import type { DevOverrides } from './types'

const NONE: DevOverrides = {
  fetch: () => undefined,
  chatTransport: () => undefined,
  warmWebView: () => true,
  appleSignInFails: () => false,
  uploadFails: () => false,
  uploadHeldAt: () => undefined,
  takeDocument: () => null,
  takeImage: () => null,
  webEnv: () => ({}),
  webScript: () => '',
  resumeDraft: () => undefined,
}

const state = { current: NONE }

export const injectDevOverrides = (next: Partial<DevOverrides>) => {
  state.current = { ...NONE, ...next }
}

export const devOverrides = () => state.current
