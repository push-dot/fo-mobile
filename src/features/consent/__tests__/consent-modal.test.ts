import { TEST_COPY } from './constants'
import { REFERENCE_CONSENT_COPY } from '../constants'
import { describe, expect, it, vi } from 'vitest'

const push = vi.fn()
vi.mock('expo-router', () => ({ router: { push } }))
vi.mock('react-native', () => ({ Keyboard: { dismiss: vi.fn() } }))
const access = vi.hoisted(() => ({ current: null as unknown }))
vi.mock('../api', () => ({ useReferenceConsentAccess: () => access.current }))

describe('showConsentModal', () => {
  it('opens the consent route with the copy and both exits', async () => {
    const { useShowConsentModal } = await import('../hooks')
    const showConsentModal = useShowConsentModal()
    const { useConsentModal } = await import('../stores')
    const onAgree = vi.fn()
    const onLater = vi.fn()
    showConsentModal({ title: TEST_COPY.title, body: TEST_COPY.body, agree: REFERENCE_CONSENT_COPY.agree }, { onAgree, onLater })
    const request = useConsentModal.getState().request!
    expect(push).toHaveBeenCalledWith('/consent')
    expect([request.title, request.body, request.agree]).toEqual([TEST_COPY.title, TEST_COPY.body, REFERENCE_CONSENT_COPY.agree])
    request.onAgree()
    request.onLater?.()
    expect([onAgree.mock.calls.length, onLater.mock.calls.length]).toEqual([1, 1])
  })

  it('has no later exit when only agreeing is offered (the consent is required)', async () => {
    const { useShowConsentModal } = await import('../hooks')
    const { useConsentModal } = await import('../stores')
    useShowConsentModal()({ title: TEST_COPY.title, body: TEST_COPY.body, agree: REFERENCE_CONSENT_COPY.agree }, { onAgree: vi.fn() })
    expect(useConsentModal.getState().request!.onLater).toBeUndefined()
  })
})

const askReferenceConsent = async (value: unknown, proceed: () => void) => {
  access.current = value
  const { useReferenceConsentGate: referenceConsentGate } = await import('../hooks')
  await referenceConsentGate()(proceed)
}

describe('useReferenceConsentGate', () => {
  it('goes straight on when the consent is on or unknown', async () => {
    const proceed = vi.fn()
    await askReferenceConsent({ ensure: async () => ({ referenceData: true }), grant: vi.fn() }, proceed)
    await askReferenceConsent({ ensure: async () => null, grant: vi.fn() }, proceed)
    expect(proceed).toHaveBeenCalledTimes(2)
  })

  it('asks first, then grants and goes on when agreed', async () => {
    const { useConsentModal } = await import('../stores')
    const proceed = vi.fn()
    const grant = vi.fn(async () => undefined)
    await askReferenceConsent({ ensure: async () => ({ referenceData: false }), grant }, proceed)
    expect(proceed).not.toHaveBeenCalled()
    useConsentModal.getState().request!.onAgree()
    await vi.waitFor(() => expect(proceed).toHaveBeenCalledTimes(1))
    expect(grant).toHaveBeenCalledTimes(1)
  })
})
