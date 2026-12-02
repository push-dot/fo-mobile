import { TEST_COPY } from './constants'
import type { Consent, Session } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({
  held: null as Session | null,
  clear: vi.fn(),
  reset: vi.fn(),
  focused: true,
  unmount: [] as (() => void)[],
  hardwareBack: null as (() => void) | null,
  setSession: vi.fn(),
  save: vi.fn(),
}))

const heldSession = {
  accessToken: 'at',
  refreshToken: 'rt',
  expiresIn: 3600,
  user: { id: 'u1', displayName: TEST_COPY.userName, locale: 'ko' },
} satisfies Session

vi.mock('react', async (orig) => {
  const actual = await orig<typeof import('react')>()
  return {
    ...actual,
    useEffect: (effect: () => void | (() => void)) => {
      const cleanup = effect()
      if (typeof cleanup === 'function') h.unmount.push(cleanup)
    },
    useCallback: (fn: () => void) => fn,
    useRef: (init: unknown) => ({ current: init }),
    useState: (init: unknown) => [init, vi.fn()],
  }
})
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() }, Platform: { OS: 'ios' } }))
const router = vi.hoisted(() => ({ back: vi.fn(), dismissTo: vi.fn(), replace: vi.fn(), push: vi.fn() }))
vi.mock('expo-router', () => ({ router, useFocusEffect: (cb: () => void) => cb(), useIsFocused: () => h.focused }))
vi.mock('@/shared/infrastructure', () => ({
  DEV_AUTH_TOKEN: undefined,
  isAppleSignInAvailable: vi.fn(),
  useSession: Object.assign(() => null, { getState: () => ({ set: h.setSession }) }),
  usePendingSession: Object.assign((selector: (s: { session: Session | null }) => unknown) => selector({ session: h.held }), {
    getState: () => ({ session: h.held, clear: h.clear }),
  }),
}))
vi.mock('@/shared/navigation', () => ({
  useHardwareBack: (onBack: (() => void) | null) => {
    h.hardwareBack = onBack
  },
}))
vi.mock('@/shared/components', () => ({ showToast: vi.fn() }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('@/features/my', () => ({ marketingResult: () => 'ok' }))
vi.mock('../stores', () => ({ useTermsConsent: { getState: () => ({ reset: h.reset }) }, usePhoneAuth: { getState: () => ({ clear: vi.fn() }) } }))
vi.mock('../api/fetchers', () => ({}))
vi.mock('../api/hooks', () => ({
  useSaveTerms: () => ({ mutateAsync: h.save }),
  useSaveReconsent: vi.fn(),
  useSendPhoneCode: vi.fn(),
  useFetchConsents: vi.fn(),
}))

const { useSignupTerms } = await import('../hooks')

beforeEach(() => {
  vi.clearAllMocks()
  h.held = heldSession
  h.unmount = []
  h.hardwareBack = null
  h.focused = true
})

describe('signup terms flow', () => {
  it('clears held tokens when the screen unmounts without consent', () => {
    useSignupTerms()
    expect(h.clear).not.toHaveBeenCalled()
    for (const cleanup of h.unmount) cleanup()
    expect(h.clear).toHaveBeenCalledTimes(1)
    expect(h.reset).toHaveBeenCalled()
  })

  it('does not clear again after consent releases held tokens before unmount', () => {
    useSignupTerms()
    h.clear.mockImplementation(() => {
      h.held = null
    })
    h.clear()
    for (const cleanup of h.unmount) cleanup()
    expect(h.clear).toHaveBeenCalledTimes(1)
  })

  it('keeps held tokens when a term document is opened', () => {
    useSignupTerms()
    router.push({ pathname: '/terms-view', params: { term: 'service' } })
    expect(h.clear).not.toHaveBeenCalled()
    expect(h.held).toBe(heldSession)
  })

  it('leaves for sign-in with one navigation and lets unmount clear held tokens', () => {
    useSignupTerms().leave()
    expect(router.dismissTo).toHaveBeenCalledTimes(1)
    expect(router.dismissTo).toHaveBeenCalledWith('/sign-in')
    expect(router.back).not.toHaveBeenCalled()
    expect(router.replace).not.toHaveBeenCalled()
    expect(h.clear).not.toHaveBeenCalled()
  })

  it('routes hardware back through the same single navigation to sign-in', () => {
    useSignupTerms()
    h.hardwareBack?.()
    expect(router.dismissTo).toHaveBeenCalledTimes(1)
    expect(router.dismissTo).toHaveBeenCalledWith('/sign-in')
    expect(router.back).not.toHaveBeenCalled()
    expect(router.replace).not.toHaveBeenCalled()
  })

  it('releases hardware back while a term document covers the screen', () => {
    h.focused = false
    useSignupTerms()
    expect(h.hardwareBack).toBeNull()
  })

  it('does not sign in when the user leaves while consent is saving', async () => {
    let resolve: (consent: Consent) => void = () => undefined
    h.save.mockReturnValue(new Promise((r) => (resolve = r)))
    const flow = useSignupTerms()
    flow.submit(false)
    flow.leave()
    resolve({ referenceData: false, updatedAt: null })
    await new Promise((r) => setTimeout(r, 0))
    expect(h.setSession).not.toHaveBeenCalled()
    expect(h.clear).not.toHaveBeenCalled()
  })
})
