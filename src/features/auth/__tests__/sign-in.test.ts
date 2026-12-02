import { TEST_COPY } from './constants'
import type { Consent, Session } from '@push/api-client'
import { LEGAL_VERSION } from '@push/shared'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const hold = vi.hoisted(() => vi.fn())
const setSession = vi.hoisted(() => vi.fn(async () => undefined))
const consents = vi.hoisted(() => vi.fn())
const exchange = vi.hoisted(() => vi.fn())
const appleCredential = vi.hoisted(() => vi.fn())

vi.mock('@/shared/infrastructure', () => ({
  createPkce: async () => ({ verifier: 'verifier', challenge: 'challenge' }),
  openAuthSession: async () => ({ type: 'success', url: 'https://push.app/callback?code=abc' }),
  requestAppleCredential: appleCredential,
  requestAppleAuthorizationCode: vi.fn(),
  useSession: { getState: () => ({ set: setSession }) },
  usePendingSession: { getState: () => ({ hold, clear: vi.fn() }) },
}))
vi.mock('@/features/consent', () => ({ consentsQuery: { queryKey: ['me', 'consents'] }, marketingResult: vi.fn() }))
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() }, Platform: { OS: 'ios' } }))
vi.mock('expo-router', () => ({ router: {}, useFocusEffect: vi.fn(), useIsFocused: vi.fn() }))
vi.mock('@/shared/navigation', () => ({ useHardwareBack: vi.fn() }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('../api/fetchers', () => ({
  startOAuth: async () => ({ authorizationUrl: 'https://auth.example/start' }),
  exchangeOAuthCode: exchange,
  exchangeAppleCredential: vi.fn(),
  readConsents: consents,
  verifyPhoneCode: vi.fn(),
  fetchAuthProvider: vi.fn(),
  requestAccountDeletion: vi.fn(),
  revokeRefreshToken: vi.fn(),
  saveTerms: vi.fn(),
  sendPhoneCode: vi.fn(),
}))

const { useSignInFlows } = await import('../hooks')

const session = {
  accessToken: 'at',
  refreshToken: 'rt',
  expiresIn: 3600,
  user: { id: 'u1', displayName: TEST_COPY.userName, locale: 'ko' },
} satisfies Session

const terms = (version: string | null): Consent => ({
  referenceData: false,
  updatedAt: null,
  terms: {
    version,
    age14At: '2026-10-21T00:00:00.000Z',
    serviceTermsAt: '2026-10-21T00:00:00.000Z',
    privacyAt: '2026-10-21T00:00:00.000Z',
    marketing: false,
    marketingAt: null,
  },
})

beforeEach(() => {
  vi.clearAllMocks()
  exchange.mockResolvedValue(session)
  setSession.mockResolvedValue(undefined)
})

describe('social sign-in terms gate', () => {
  it('sends a returning account with a stale terms version to consent without opening the session', async () => {
    consents.mockResolvedValue(terms('2026-10-29'))
    await expect(useSignInFlows().signIn('google')).resolves.toEqual({ kind: 'terms' })
    expect(consents).toHaveBeenCalledWith('at')
    expect(hold).toHaveBeenCalledWith(session)
    expect(setSession).not.toHaveBeenCalled()
  })

  it('sends an account with no terms record to consent', async () => {
    consents.mockResolvedValue({ referenceData: false, updatedAt: null })
    await expect(useSignInFlows().signIn('github')).resolves.toEqual({ kind: 'terms' })
    expect(hold).toHaveBeenCalledWith(session)
    expect(setSession).not.toHaveBeenCalled()
  })

  it('opens the session when the stored terms version is current', async () => {
    consents.mockResolvedValue(terms(LEGAL_VERSION))
    await expect(useSignInFlows().signIn('google')).resolves.toEqual({ kind: 'session' })
    expect(setSession).toHaveBeenCalledWith(session)
    expect(hold).not.toHaveBeenCalled()
  })

  it('does not open a session when the terms read fails', async () => {
    consents.mockRejectedValue(new Error('offline'))
    await expect(useSignInFlows().signIn('google')).rejects.toThrow('offline')
    expect(setSession).not.toHaveBeenCalled()
    expect(hold).not.toHaveBeenCalled()
  })

  it('reports a failed Apple sign-in without exchanging a token', async () => {
    appleCredential.mockResolvedValue({ kind: 'failed' })
    await expect(useSignInFlows().signInWithApple()).resolves.toEqual({ kind: 'failed' })
    expect(setSession).not.toHaveBeenCalled()
  })
})
