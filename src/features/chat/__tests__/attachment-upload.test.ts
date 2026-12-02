import { type StreamEvent } from '@push/api-client'
import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { framesOf } from './frames'
import { UPLOAD_ERROR_TEXT } from '../constants'
import { ATTACHMENT_UPLOAD_TEXT } from './constants'
import type { NamedFile } from './types'

const api = vi.hoisted(() => ({
  conversations: { stream: vi.fn(), follow: vi.fn(), resolveApproval: vi.fn(), messages: vi.fn(), turns: vi.fn() },
  me: { updateSettings: vi.fn() },
}))
const upload = vi.hoisted(() => vi.fn())
const botApi = vi.hoisted(() => ({
  bots: { cancel: vi.fn(), send: vi.fn(), follow: vi.fn(), get: vi.fn(), transcript: vi.fn(), answer: vi.fn() },
}))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({
  api,
  botApi,
  http: {},
  devOverrides: () => ({ chatTransport: () => undefined }),
  hapticImpactLight: vi.fn(),
  hapticNotify: vi.fn(),
}))
vi.mock('@/features/sources', () => ({ sourcesApi: { upload, list: vi.fn() } }))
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
const qc = new QueryClient()
const engine = createChatRunEngine(qc)
const { send } = engine

const file = { uri: 'file:///resume.pdf', name: 'resume.pdf', mimeType: 'application/pdf', size: 1200 }
const sourceId = '11111111-1111-4111-8111-111111111111'

const frames = (...evs: StreamEvent[]) => framesOf(...evs)
const chat = (id: string) => engine.chat(id)!

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
  botApi.bots.send.mockImplementation(() => frames({ type: 'token', text: ATTACHMENT_UPLOAD_TEXT.yes }, { type: 'done', operation: null }))
  botApi.bots.follow.mockImplementation(() => frames())
})

describe('chat attachment upload', () => {
  it('uploads the file, shows sending, then streams context.evidenceIds', async () => {
    let sending = false
    upload.mockImplementation(async () => {
      sending = chat('c-up').working != null
      return { id: sourceId }
    })
    send('c-up', ATTACHMENT_UPLOAD_TEXT.lookAtFile, file)
    await vi.waitFor(() => expect(chat('c-up').working).toBeNull())
    expect(sending).toBe(true)
    expect(upload).toHaveBeenCalledWith(file)
    expect(botApi.bots.send).toHaveBeenCalledWith(
      'c-up',
      { text: ATTACHMENT_UPLOAD_TEXT.lookAtFile, attachments: [{ kind: 'file', id: sourceId }] },
      expect.anything(),
    )
    expect(botApi.bots.send.mock.calls[0]?.[1]).not.toHaveProperty('attachment')
  })

  it('keeps documentId when the file upload adds evidenceIds', async () => {
    upload.mockResolvedValue({ id: sourceId })
    send('c-doc', ATTACHMENT_UPLOAD_TEXT.fitToPosting, file, 'match_posting', { documentId: 'doc-1' })
    await vi.waitFor(() => expect(chat('c-doc').working).toBeNull())
    expect(botApi.bots.send).toHaveBeenCalledWith(
      'c-doc',
      {
        text: ATTACHMENT_UPLOAD_TEXT.fitToPosting,
        intent: 'match_posting',
        attachments: [
          { kind: 'document', id: 'doc-1' },
          { kind: 'file', id: sourceId },
        ],
      },
      expect.anything(),
    )
  })

  it('does not stream when the upload fails', async () => {
    upload.mockRejectedValue(new Error('offline'))
    send('c-fail', ATTACHMENT_UPLOAD_TEXT.lookAtFile, file)
    await vi.waitFor(() => expect(chat('c-fail').items.at(-1)).toMatchObject({ type: 'error', text: UPLOAD_ERROR_TEXT }))
    expect(botApi.bots.send).not.toHaveBeenCalled()
    expect(chat('c-fail').working).toBeNull()
  })

  it('uploads a file queued while the agent is working', async () => {
    let release: () => void = () => {}
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    const first = { uri: 'file:///first.pdf', name: 'first.pdf', mimeType: 'application/pdf', size: 10 }
    const queued = { uri: 'file:///queued.pdf', name: 'queued.pdf', mimeType: 'application/pdf', size: 20 }
    upload.mockImplementation(async (picked: NamedFile) => {
      if (picked.name === 'first.pdf') await gate
      return { id: picked.name === 'first.pdf' ? 'src-first' : sourceId }
    })
    send('c-q', ATTACHMENT_UPLOAD_TEXT.first, first)
    await vi.waitFor(() => expect(chat('c-q').working).not.toBeNull())
    send('c-q', ATTACHMENT_UPLOAD_TEXT.next, queued)
    expect(upload).toHaveBeenCalledTimes(1)
    expect(chat('c-q').queue).toEqual([{ text: ATTACHMENT_UPLOAD_TEXT.next, file: queued }])
    release()
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(upload).toHaveBeenCalledWith(queued)
    expect(botApi.bots.send).toHaveBeenLastCalledWith(
      'c-q',
      { text: ATTACHMENT_UPLOAD_TEXT.next, attachments: [{ kind: 'file', id: sourceId }] },
      expect.anything(),
    )
  })

  it('does not stream a queued file when its upload fails', async () => {
    let release: () => void = () => {}
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    const first = { uri: 'file:///first.pdf', name: 'first.pdf', mimeType: 'application/pdf', size: 10 }
    const queued = { uri: 'file:///queued.pdf', name: 'queued.pdf', mimeType: 'application/pdf', size: 20 }
    upload.mockImplementation(async (picked: NamedFile) => {
      if (picked.name === 'first.pdf') {
        await gate
        return { id: 'src-first' }
      }
      throw new Error('offline')
    })
    send('c-q-fail', ATTACHMENT_UPLOAD_TEXT.first, first)
    await vi.waitFor(() => expect(chat('c-q-fail').working).not.toBeNull())
    send('c-q-fail', ATTACHMENT_UPLOAD_TEXT.next, queued)
    release()
    await vi.waitFor(() => expect(chat('c-q-fail').items.some((item) => item.type === 'error')).toBe(true))
    expect(botApi.bots.send).toHaveBeenCalledTimes(1)
    expect(botApi.bots.send.mock.calls[0]?.[1]).toMatchObject({ text: ATTACHMENT_UPLOAD_TEXT.first })
    expect(chat('c-q-fail').working).toBeNull()
  })

  it('streams an existing source id without uploading again', async () => {
    send('c-src', ATTACHMENT_UPLOAD_TEXT.fixThisDoc, undefined, undefined, { evidenceIds: [sourceId] })
    await vi.waitFor(() => expect(chat('c-src').working).toBeNull())
    expect(upload).not.toHaveBeenCalled()
    expect(botApi.bots.send).toHaveBeenCalledWith(
      'c-src',
      { text: ATTACHMENT_UPLOAD_TEXT.fixThisDoc, attachments: [{ kind: 'file', id: sourceId }] },
      expect.anything(),
    )
  })

  it('does not upload or attach a name-only chip to the stream body', async () => {
    send('c-name', ATTACHMENT_UPLOAD_TEXT.hello, 'note.pdf')
    await vi.waitFor(() => expect(chat('c-name').working).toBeNull())
    expect(upload).not.toHaveBeenCalled()
    expect(botApi.bots.send).toHaveBeenCalledWith('c-name', { text: ATTACHMENT_UPLOAD_TEXT.hello }, expect.anything())
  })
})
