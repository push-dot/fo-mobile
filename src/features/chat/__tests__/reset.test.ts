import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { emptyChat } from '../utils/reducer'
import { hang, scripted } from './frames'
import { RESET_TEXT } from './constants'

const botApi = vi.hoisted(() => ({ bots: { cancel: vi.fn(), send: vi.fn(), follow: vi.fn(), get: vi.fn(), transcript: vi.fn(), answer: vi.fn(), clearChat: vi.fn() } }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ api: {}, botApi, http: {}, devOverrides: () => ({ chatTransport: () => undefined }), hapticImpactLight: vi.fn(), hapticNotify: vi.fn() }))
vi.mock('@/features/sources', () => ({ sourcesApi: { upload: vi.fn() } }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: vi.fn() }))
vi.mock('expo-router', () => ({ router: {}, useLocalSearchParams: vi.fn() }))
vi.mock('react-native', () => ({ Alert: {}, Keyboard: {}, Platform: {} }))
vi.mock('@/features/auth', () => ({}))
vi.mock('@/features/billing', () => ({}))
vi.mock('@/features/bots', () => ({}))
vi.mock('@/shared/components', () => ({}))
vi.mock('@/shared/dialogs/alert', () => ({}))
vi.mock('@/shared/navigation', () => ({}))

const { useDraftStore, setDraftText, useConsentPrompt } = await import('../stores')
const { createChatRunEngine } = await import('../hooks')
const qc = new QueryClient()
const engine = createChatRunEngine(qc)
const { send } = engine
const { onSessionCleared, runSessionCleared } = await import('@/shared/infrastructure/session-events')
onSessionCleared(engine.reset)

describe('session cleared', () => {
  it('aborts the running stream and forgets chats, drafts and the consent prompt', async () => {
    let signal: AbortSignal | undefined
    botApi.bots.send.mockImplementation((_id: string, _body: unknown, s: AbortSignal) => {
      signal = s
      return scripted({ wait: hang })
    })
    engine.edit('c1', () => ({ ...emptyChat }))
    setDraftText('c1', RESET_TEXT.unsent)
    useConsentPrompt.setState({ open: true })
    send('c1', RESET_TEXT.hello)
    await vi.waitFor(() => expect(signal).toBeDefined())

    runSessionCleared()

    expect(signal?.aborted).toBe(true)
    expect(engine.chat('c1')).toBeUndefined()
    expect(useDraftStore.getState().byBot).toEqual({})
    expect(useConsentPrompt.getState()).toEqual({ open: false, pendingOpen: null, retry: null })
  })
})

describe('clear chat', () => {
  it('drops frames that arrive after the chat was cleared', async () => {
    let release: (() => void) | undefined
    botApi.bots.send.mockImplementation(() =>
      scripted(
        {
          wait: () =>
            new Promise<void>((resolve) => {
              release = resolve
            }),
        },
        { value: { type: 'token', text: RESET_TEXT.lateReply, seq: 1 } },
        { value: { type: 'status', text: RESET_TEXT.reading, seq: 2 } },
      ),
    )
    botApi.bots.clearChat.mockResolvedValue(undefined)
    send('c2', RESET_TEXT.hello)
    await vi.waitFor(() => expect(release).toBeDefined())

    engine.clearLocal('c2')
    release?.()
    await new Promise((resolve) => setTimeout(resolve, 40))

    expect(engine.chat('c2')).toEqual(emptyChat)
  })

  it('keeps a newer run working when an aborted run ends without frames', async () => {
    let release: (() => void) | undefined
    botApi.bots.send
      .mockImplementationOnce(() =>
        scripted({
          wait: () =>
            new Promise<void>((resolve) => {
              release = resolve
            }),
        }),
      )
      .mockImplementationOnce(() =>
        scripted({ wait: hang }),
      )
    botApi.bots.clearChat.mockResolvedValue(undefined)
    send('c3', RESET_TEXT.hello)
    await vi.waitFor(() => expect(release).toBeDefined())

    engine.clearLocal('c3')
    send('c3', RESET_TEXT.again)
    expect(engine.chat('c3')!.working).not.toBeNull()
    release?.()
    await new Promise((resolve) => setTimeout(resolve, 40))

    expect(engine.chat('c3')!.working).not.toBeNull()
  })
})
