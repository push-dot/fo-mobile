import { ApiError } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MOVED_NONE } from '../constants'

const h = vi.hoisted(() => ({
  slots: [] as unknown[],
  slot: 0,
  send: vi.fn(),
  verify: vi.fn(),
  ask: vi.fn(),
  toast: vi.fn(),
}))

vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useState: (initial: unknown) => {
    const index = h.slot++
    if (!(index in h.slots)) h.slots[index] = typeof initial === 'function' ? initial() : initial
    return [h.slots[index], (next: unknown) => (h.slots[index] = typeof next === 'function' ? next(h.slots[index]) : next)]
  },
  useEffect: () => undefined,
  useRef: (value: unknown) => ({ current: value }),
}))
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() } }))
vi.mock('expo-router', () => ({ router: { back: vi.fn(), replace: vi.fn() }, useIsFocused: () => true }))
vi.mock('@/features/auth', async () => import('@/features/auth/utils/auth-flow'))
vi.mock('@/shared/components', () => ({ TOAST_ABOVE: { cta: 0 }, askConfirm: h.ask, showToast: h.toast }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: h.toast }))
vi.mock('@/shared/dialogs/alert', () => ({ askConfirm: h.ask }))
vi.mock('../api/hooks', () => ({
  useContact: () => ({ data: { phone: null, email: null, loginEmail: null } }),
  useSendContactPhoneCode: () => ({ mutateAsync: h.send }),
  useVerifyContactPhone: () => ({ mutateAsync: h.verify }),
  useSendContactEmailCode: () => ({ mutateAsync: vi.fn() }),
  useVerifyContactEmail: () => ({ mutateAsync: vi.fn() }),
}))

const { useContactForm } = await import('../hooks')
const { takenCopy } = await import('../utils/contact')

const rerender = () => {
  h.slot = 0
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('contact form with a number another account holds', () => {
  beforeEach(() => {
    h.slots = []
    h.send.mockReset().mockResolvedValue({ cooldownSeconds: 60, expiresAt: '' })
    h.verify.mockReset()
    h.ask.mockReset()
    h.toast.mockReset()
  })

  it.each([true, false])('re-sends the same code with moveDocuments when canMoveDocuments is %s', async (canMoveDocuments) => {
    h.verify
      .mockRejectedValueOnce(new ApiError('phone taken', 'PHONE_TAKEN', 409, { canMoveDocuments }))
      .mockResolvedValueOnce({ phone: '+821012345678', moved: { documents: 0, files: 0 } })
    rerender()
    useContactForm('job-1').phone.onChange('010-1234-5678')
    rerender()
    useContactForm('job-1').phone.send()
    await settle()
    rerender()
    useContactForm('job-1').phone.onCode('123456')
    rerender()
    useContactForm('job-1').phone.confirm()
    await settle()
    const request = h.ask.mock.calls[0]?.[0] as { body: string; confirm: string; onConfirm: () => void }
    expect(request).toMatchObject(takenCopy(canMoveDocuments))
    request.onConfirm()
    await settle()
    expect(h.verify).toHaveBeenNthCalledWith(1, { phone: '+821012345678', code: '123456' })
    expect(h.verify).toHaveBeenNthCalledWith(2, { phone: '+821012345678', code: '123456', moveDocuments: true })
    expect(h.toast).toHaveBeenCalledWith({ message: MOVED_NONE })
  })
})
