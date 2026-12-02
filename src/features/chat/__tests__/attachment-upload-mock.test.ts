import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { UPLOAD_ERROR_TEXT } from '../constants'
import { ATTACHMENT_UPLOAD_MOCK_TEXT } from './constants'

const upload = vi.hoisted(() => vi.fn())
const post = vi.hoisted(() => vi.fn())
const failing = vi.hoisted(() => ({ on: false }))
const dev = vi.hoisted(() => ({ transport: undefined as object | undefined }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ devOverrides: () => ({ chatTransport: () => dev.transport }), api: {}, botApi: { bots: {} }, http: {} }))
vi.mock('@/shared/infrastructure/api-client', () => ({ http: { post } }))
vi.mock('@/features/chat', async () => ({ ...(await import('../api/fetchers')), ...(await import('../api/schemas')), ...(await import('../stores')) }))
vi.mock('@/features/sources', () => ({ sourcesApi: { upload, list: vi.fn() } }))
vi.mock('@/mock/toggles', () => ({ mockOverrides: { uploadFails: () => failing.on } }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('expo-router', () => ({ router: {}, useLocalSearchParams: vi.fn() }))
vi.mock('react-native', () => ({ Alert: {}, Keyboard: {}, Platform: {} }))
vi.mock('@/features/auth', () => ({}))
vi.mock('@/features/billing', () => ({}))
vi.mock('@/features/bots', () => ({}))
vi.mock('@/shared/components', () => ({}))
vi.mock('@/shared/dialogs/alert', () => ({}))
vi.mock('@/shared/navigation', () => ({}))

const { createChatRunEngine } = await import('../hooks')
const { installChatMock, mockChatTransport } = await import('@/mock/chat-transport')
installChatMock()
dev.transport = mockChatTransport
const qc = new QueryClient()
const engine = createChatRunEngine(qc)
const { send } = engine

const file = { uri: 'file:///resume.pdf', name: 'resume.pdf', mimeType: 'application/pdf', size: 1200 }
const chat = (id: string) => engine.chat(id)!

beforeEach(() => {
  vi.clearAllMocks()
  failing.on = false
  qc.clear()
  post.mockResolvedValue({ data: [{ wait: 0, event: { type: 'done', at: 0 } }] })
})

describe('chat attachment in mock mode', () => {
  it('runs the script with the file name and does not upload', async () => {
    send('c-mock', ATTACHMENT_UPLOAD_MOCK_TEXT.fitToFile, file)
    await vi.waitFor(() => expect(chat('c-mock').working).toBeNull())
    expect(upload).not.toHaveBeenCalled()
    expect(post).toHaveBeenCalledWith('chat/runs', {
      body: expect.objectContaining({ text: ATTACHMENT_UPLOAD_MOCK_TEXT.fitToFile, attachment: 'resume.pdf' }),
    })
    expect(post.mock.calls[0]?.[1].body).not.toHaveProperty('file')
  })

  it('draws the upload error and starts no run when mock uploads fail', async () => {
    failing.on = true
    send('c-fail', ATTACHMENT_UPLOAD_MOCK_TEXT.fitToFile, file)
    await vi.waitFor(() => expect(chat('c-fail').working).toBeNull())
    expect(post).not.toHaveBeenCalled()
    expect(chat('c-fail').items.at(-1)).toMatchObject({ type: 'error', text: UPLOAD_ERROR_TEXT })
  })
})
