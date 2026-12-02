import { ApiError } from '@push/api-client'
import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CHAT_STOP_FAILED, CHAT_STOP_FORBIDDEN, STOPPING_TEXT } from '../constants'
import { emptyChat } from '../utils/reducer'
import { STOP_TEXT } from './constants'

const api = vi.hoisted(() => ({
  conversations: { stream: vi.fn(), follow: vi.fn(), resolveApproval: vi.fn(), messages: vi.fn(), turns: vi.fn(), cancel: vi.fn() },
  me: { updateSettings: vi.fn() },
}))
const botApi = vi.hoisted(() => ({ bots: { cancel: vi.fn(), send: vi.fn(), follow: vi.fn(), get: vi.fn(), transcript: vi.fn(), answer: vi.fn() } }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ api, botApi, http: {}, devOverrides: () => ({ chatTransport: () => undefined }), hapticImpactLight: vi.fn(), hapticNotify: vi.fn() }))
vi.mock('@/features/sources', () => ({ sourcesApi: { upload: vi.fn(), list: vi.fn() } }))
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
const { stop } = engine
const chat = (id: string) => engine.chat(id)!

const prime = () => engine.edit('c1', () => ({ ...emptyChat, working: { verbs: [STOP_TEXT.thinking], startedAt: 1 }, runStartedAt: 1 }))

const settled = async () => {
  const result = botApi.bots.cancel.mock.results.at(-1)?.value
  if (result && typeof result.then === 'function') await result.catch(() => undefined)
}

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
  botApi.bots.cancel.mockResolvedValue({ status: 'CANCELLED' })
})

describe('stop', () => {
  it('says the stopping status while the cancel is out, and gives the old status back when it fails', async () => {
    prime()
    botApi.bots.cancel.mockRejectedValueOnce(new Error('offline'))
    const done = stop('c1')
    expect(chat('c1').working?.verbs).toEqual([STOPPING_TEXT])
    await done
    expect(chat('c1').working?.verbs).toEqual([STOP_TEXT.thinking])
  })

  it('keeps the chat idle when the cancel fails after the run already ended', async () => {
    prime()
    let fail: ((error: Error) => void) | undefined
    botApi.bots.cancel.mockReturnValueOnce(
      new Promise((_, reject) => {
        fail = reject
      }),
    )
    stop('c1')
    engine.edit('c1', (c) => ({ ...c, working: null, runStartedAt: null }))
    fail?.(new Error('offline'))
    await settled()
    expect(chat('c1').working).toBeNull()
  })

  it('cancels the server job once, then clears the local run', async () => {
    prime()
    const failure = stop('c1')
    expect(botApi.bots.cancel).toHaveBeenCalledExactlyOnceWith('c1')
    expect(chat('c1').working).not.toBeNull()
    expect(await failure).toBeUndefined()
    expect(chat('c1').working).toBeNull()
  })

  it('shows the other-member copy on 403 and keeps the stop control', async () => {
    prime()
    botApi.bots.cancel.mockRejectedValueOnce(new ApiError('forbidden', 'FORBIDDEN', 403))
    const failure = stop('c1')
    await settled()
    expect(await failure).toBe(CHAT_STOP_FORBIDDEN)
    expect(chat('c1').working).not.toBeNull()
  })

  it('stays quiet when the job already finished (409) and clears the local run', async () => {
    prime()
    botApi.bots.cancel.mockRejectedValueOnce(new ApiError('finished', 'CONFLICT', 409))
    expect(await stop('c1')).toBeUndefined()
    expect(botApi.bots.cancel).toHaveBeenCalledOnce()
    expect(chat('c1').working).toBeNull()
  })

  it('uses the stop-failed copy for any other error and keeps the stop control', async () => {
    prime()
    botApi.bots.cancel.mockRejectedValueOnce(new Error('offline'))
    const failure = stop('c1')
    await settled()
    expect(await failure).toBe(CHAT_STOP_FAILED)
    expect(chat('c1').working).not.toBeNull()
  })
})
