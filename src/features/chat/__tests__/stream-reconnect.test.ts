import { QueryClient } from '@tanstack/react-query'
import type { BotContract } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { framesOf, scripted } from './frames'
import { STREAM_RECONNECT_TEXT } from './constants'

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

const cut = (...evs: BotContract.StreamEvent[]) =>
  scripted<BotContract.StreamEvent>(...evs.map((value) => ({ value })), {
    wait: () => {
      throw new TypeError('Network request failed')
    },
  })

const chat = (id: string) => engine.chat(id)!

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
})

describe('a dropped bot stream', () => {
  it('keeps the rest of the answer in the same bubble after it reconnects', async () => {
    const turn = 'job-1'
    const at = '2026-11-25T21:26:38Z'
    botApi.bots.send.mockImplementation(() => cut(
      { type: 'token', text: STREAM_RECONNECT_TEXT.afterChangePartial, seq: 36, at, turn },
    ))
    botApi.bots.follow.mockImplementation(() =>
      framesOf({ type: 'token', text: STREAM_RECONNECT_TEXT.partialTail, seq: 37, at, turn }, { type: 'done', operation: null, seq: 38, at, turn }),
    )
    send('c-drop', STREAM_RECONNECT_TEXT.changeRoleToBackend)
    await vi.waitFor(() => expect(chat('c-drop').working).toBeNull())
    const texts = chat('c-drop').items.flatMap((item) => (item.type === 'agentText' ? [item.text] : []))
    expect(texts).toEqual([STREAM_RECONNECT_TEXT.afterChangeFull])
    expect(botApi.bots.follow).toHaveBeenCalledWith('c-drop', 36, expect.anything())
  })
})
