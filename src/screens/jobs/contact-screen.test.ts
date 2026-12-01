import { ApiError } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'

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
    if (!(index in h.slots)) h.slots[index] = initial
    return [h.slots[index], (next: unknown) => (h.slots[index] = typeof next === 'function' ? next(h.slots[index]) : next)]
  },
  useEffect: () => undefined,
  useRef: (value: unknown) => ({ current: value }),
}))
vi.mock('react-native', () => ({ View: 'View' }))
vi.mock('expo-router', () => ({ router: { back: vi.fn(), replace: vi.fn() }, useIsFocused: () => true, useLocalSearchParams: () => ({ postingId: 'job-1' }) }))
vi.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({ invalidateQueries: vi.fn(async () => undefined) }) }))
vi.mock('@/features/auth', async () => import('@/features/auth/utils/auth-flow'))
vi.mock('@/features/jobs', async () => ({
  ...(await import('@/features/jobs/constants')),
  ...(await import('@/features/jobs/utils/contact')),
  ContactCodeFields: 'ContactCodeFields',
  useContact: () => ({ data: { phone: null, email: null, loginEmail: null } }),
  sendContactPhoneCode: h.send,
  verifyContactPhone: h.verify,
  sendContactEmailCode: vi.fn(),
  verifyContactEmail: vi.fn(),
}))
vi.mock('@/shared/components', () => ({ Button: 'Button', Sheet: 'Sheet', Text: 'Text', TextField: 'TextField', askConfirm: h.ask, showToast: h.toast }))
vi.mock('@/shared/utility', async () => import('@/shared/utility/first-param'))

const { default: ContactScreen } = await import('./contact-screen')
const { takenCopy } = await import('@/features/jobs/utils/contact')

type Node = { type?: unknown; props?: Record<string, unknown> & { children?: unknown } }
type CodeFields = { field: Node; onSend: () => void; onCode: (code: string) => void; onConfirm: () => void }

const find = (node: unknown, type: string): Node | null => {
  if (Array.isArray(node)) return node.map((child) => find(child, type)).find(Boolean) ?? null
  if (!node || typeof node !== 'object') return null
  const element = node as Node
  if (element.type === type) return element
  return find(element.props?.children, type)
}

const codeFields = () => {
  h.slot = 0
  const fields = find(ContactScreen(), 'ContactCodeFields')
  if (!fields) throw new Error('no phone code fields')
  return fields.props as unknown as CodeFields
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('contact screen with a number another account holds', () => {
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
    ;(codeFields().field.props?.onChangeText as (text: string) => void)('010-1234-5678')
    codeFields().onSend()
    await settle()
    codeFields().onCode('123456')
    codeFields().onConfirm()
    await settle()
    const request = h.ask.mock.calls[0]?.[0] as { body: string; confirm: string; onConfirm: () => void }
    expect(request).toMatchObject(takenCopy(canMoveDocuments))
    request.onConfirm()
    await settle()
    expect(h.verify).toHaveBeenNthCalledWith(1, { phone: '+821012345678', code: '123456' })
    expect(h.verify).toHaveBeenNthCalledWith(2, { phone: '+821012345678', code: '123456', moveDocuments: true })
    expect(h.toast).toHaveBeenCalledWith({ message: '번호를 연결했어요' })
  })
})
