import { QueryClient } from '@tanstack/react-query'
import type { StreamEvent } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { framesOf } from './frames'
import { BOT_SEND_EVENT_TEXT } from './constants'

const botApi = vi.hoisted(() => ({
  bots: { cancel: vi.fn(), send: vi.fn(), follow: vi.fn(), get: vi.fn(), transcript: vi.fn(), answer: vi.fn() },
}))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ api: {}, botApi, http: {}, devOverrides: () => ({ chatTransport: () => undefined }), hapticImpactLight: vi.fn(), hapticNotify: vi.fn() }))
vi.mock('@/features/sources', () => ({ sourcesApi: { list: vi.fn() } }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('expo-router', () => ({ router: {}, useLocalSearchParams: vi.fn() }))
vi.mock('react-native', () => ({ Alert: {}, Keyboard: {}, Platform: {} }))
vi.mock('@/features/auth', () => ({}))
vi.mock('@/features/billing', () => ({}))
vi.mock('@/features/bots', () => ({}))
vi.mock('@/shared/components', () => ({}))
vi.mock('@/shared/dialogs/alert', () => ({}))
vi.mock('@/shared/navigation', () => ({}))

const { onBotSend } = await import('../stores')
const { createChatRunEngine } = await import('../hooks')
const qc = new QueryClient()
const engine = createChatRunEngine(qc)
const { send } = engine

const frames = (...evs: StreamEvent[]) => framesOf(...evs)

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
  botApi.bots.send.mockImplementation(() => frames({ type: 'token', text: BOT_SEND_EVENT_TEXT.yes }, { type: 'done', operation: null }))
})

describe('bot send event', () => {
  it('tells listeners before the message goes out', async () => {
    const listener = vi.fn(() => expect(botApi.bots.send).not.toHaveBeenCalled())
    const off = onBotSend(listener)
    send('c1', BOT_SEND_EVENT_TEXT.hello)
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(1))
    expect(listener).toHaveBeenCalledTimes(1)
    off()
  })

  it('still sends when a listener throws', async () => {
    const off = onBotSend(() => {
      throw new Error('ask failed')
    })
    send('c1', BOT_SEND_EVENT_TEXT.hello)
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(1))
    off()
  })
})
