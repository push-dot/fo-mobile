import { ApiError, type BotContract } from '@push/api-client'
import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { BotId } from '@/features/bots'
import { applyEvent, emptyChat } from '../utils/reducer'
import { fromStream } from '../api/schemas'
import { framesOf, hang, scripted } from './frames'
import { QS_COPY, STATUS_COPY } from '../constants'
import { ONE_CHAT_TEXT } from './constants'
import type { TextRow, TypedRow, Wire } from './types'

const qc = new QueryClient()
const upload = vi.hoisted(() => vi.fn())
const botApi = vi.hoisted(() => ({
  bots: {
    get: vi.fn(),
    transcript: vi.fn(),
    send: vi.fn(),
    follow: vi.fn(),
    cancel: vi.fn(),
    answer: vi.fn(),
  },
}))
const api = vi.hoisted(() => ({
  conversations: { cancel: vi.fn(), stream: vi.fn(), follow: vi.fn(), resolveApproval: vi.fn(), messages: vi.fn(), turns: vi.fn() },
  me: { updateSettings: vi.fn() },
}))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ api, botApi, http: {}, devOverrides: () => ({ chatTransport: () => undefined }), hapticImpactLight: vi.fn(), hapticNotify: vi.fn() }))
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
vi.mock('@tanstack/react-query', async (actual) => ({ ...(await actual<object>()), useQueryClient: () => qc }))
vi.mock('@/shared/hooks/use-flow-state', () => {
  const states = new Map<string, unknown>()
  return { useFlowState: <T,>(key: string, init: () => T) => (states.has(key) ? states : states.set(key, init())).get(key) as T }
})

const { askConsentThen, attach, useConsentPrompt, useDraftStore } = await import('../stores')
const { restoreBotTurns } = await import('../api/schemas')
const hooks = await import('../hooks')
const openBot = hooks.useOpenBot()
const engine = hooks.useChatRunEngine()
const { releaseConsent: grantConsent, laterConsent, send, stop } = engine

const chat = (id: string) => engine.chat(id)!
const file = { uri: 'file:///a.pdf', name: 'a.pdf', mimeType: 'application/pdf', size: 4 }
const at = '2026-11-13T00:00:00.000Z'

const turn = (id: string, events: BotContract.TurnEvent[], user = ONE_CHAT_TEXT.question): BotContract.Turn => ({
  id,
  status: 'DONE',
  createdAt: at,
  user: { messageId: `u-${id}`, text: user, attachments: [] },
  answer: null,
  events,
  assistant: null,
})

const token = (text: string, seq: number): BotContract.TurnEvent => ({ type: 'token', text, seq, at })
const status = (seq: number): BotContract.TurnEvent => ({ type: 'status', text: STATUS_COPY.think, phase: 'thinking', since: at, seq, at })

const live = (turnId: string, seq: number, text: string, type: 'token' | 'done' | 'status' = 'token') =>
  type === 'done'
    ? { type: 'done' as const, operation: null, seq, at, turn: turnId }
    : type === 'status'
      ? { type: 'status' as const, text, phase: 'thinking' as const, since: at, seq, at, turn: turnId }
      : { type: 'token' as const, text, seq, at, turn: turnId }

const texts = (id: string) => chat(id).items.filter((item) => item.type === 'agentText').map((item) => item.text)

const frames = (...items: Wire[]) => framesOf(...items)

const dropped = () => {
  throw new Error('dropped')
}

const collect = async <T>(g: AsyncIterable<T>) => {
  const out: T[] = []
  for await (const item of g) out.push(item)
  return out
}

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
  upload.mockResolvedValue({ id: 'src-1' })
  botApi.bots.follow.mockReset()
  botApi.bots.send.mockReset()
  botApi.bots.follow.mockImplementation(() => frames())
  botApi.bots.get.mockResolvedValue({ id: 'b-push' })
})

describe('one chat per bot', () => {
  it('stores a chat under the id the server returns for push', async () => {
    botApi.bots.transcript.mockResolvedValue({
      data: [turn('t1', [token(QS_COPY.weekPrefix, 1)], ONE_CHAT_TEXT.closingThisWeek)],
      page: { nextCursor: null, hasMore: false },
      live: null,
    })
    const key = await openBot('push')
    expect(key).toBe('b-push')
    expect(engine.chat('push')).toBeUndefined()
    expect(chat('b-push').items).toMatchObject([{ type: 'user', text: ONE_CHAT_TEXT.closingThisWeek }, { type: 'agentText', id: 't1:1', text: QS_COPY.weekPrefix }])
  })

  it('opens the same bot twice without loading the transcript again', async () => {
    botApi.bots.transcript.mockResolvedValue({
      data: [turn('t1', [token(ONE_CHAT_TEXT.hello, 1)])],
      page: { nextCursor: null, hasMore: false },
      live: null,
    })
    await openBot('push')
    await openBot('b-push')
    expect(botApi.bots.transcript).toHaveBeenCalledTimes(1)
    expect(texts('b-push')).toEqual([ONE_CHAT_TEXT.hello])
  })

  it('reattaches after lastSeq and does not repeat text already on the page', async () => {
    botApi.bots.transcript.mockResolvedValue({
      data: [turn('t1', [token(ONE_CHAT_TEXT.helloFirst, 1), token(ONE_CHAT_TEXT.helloSecond, 2)])],
      page: { nextCursor: null, hasMore: false },
      live: { turnId: 't1', lastSeq: 2 },
    })
    botApi.bots.follow.mockImplementation((_id: string, after?: number) =>
      after === 2 ? frames(live('t1', 3, ONE_CHAT_TEXT.politeEnding), live('t1', 4, '', 'done')) : frames(),
    )
    await openBot('b1')
    await vi.waitFor(() => expect(chat('b1').working).toBeNull())
    expect(botApi.bots.follow).toHaveBeenCalledWith('b1', 2, expect.anything())
    expect(texts('b1')).toEqual([ONE_CHAT_TEXT.helloPolite])
    expect(chat('b1').items.some((item) => item.type === 'worked')).toBe(true)
  })

  it('uses the same entry id for a live piece and the reopened turn', async () => {
    const events = [token(ONE_CHAT_TEXT.helloFirst, 1), status(2), token(ONE_CHAT_TEXT.helloSecond, 3), { type: 'tool' as const, name: 'read', state: 'ok' as const, summary: ONE_CHAT_TEXT.read, seq: 4, at }, token(ONE_CHAT_TEXT.end, 5)]
    const restored = restoreBotTurns([turn('t1', events)])
    const played = await collect(fromStream(frames(live('t1', 1, ONE_CHAT_TEXT.helloFirst), live('t1', 2, STATUS_COPY.think, 'status'), live('t1', 3, ONE_CHAT_TEXT.helloSecond), { type: 'tool', name: 'read', state: 'ok', summary: ONE_CHAT_TEXT.read, seq: 4, at, turn: 't1' }, live('t1', 5, ONE_CHAT_TEXT.end), live('t1', 6, '', 'done')), () => frames()))
    let liveState = emptyChat
    for (const event of played) liveState = applyEvent(liveState, event)
    const ids = (items: TypedRow[]) => items.filter((item) => item.type === 'agentText').map((item) => item.id)
    expect(ids(restored.items)).toEqual(['t1:1', 't1:5'])
    expect(ids(liveState.items)).toEqual(['t1:1', 't1:5'])
  })

  it('sends a queued run with the intent and the uploaded attachment', async () => {
    let release!: () => void
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    botApi.bots.send.mockImplementation(() => scripted<Wire>({ value: live('t', 1, STATUS_COPY.think, 'status') }, { wait: () => gate }, { value: live('t', 2, '', 'done') }))
    send('b-q', ONE_CHAT_TEXT.first)
    await vi.waitFor(() => expect(chat('b-q').working).not.toBeNull())
    send('b-q', ONE_CHAT_TEXT.next, file, 'fit')
    expect(chat('b-q').queue).toEqual([{ text: ONE_CHAT_TEXT.next, file }])
    release()
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(botApi.bots.send).toHaveBeenLastCalledWith(
      'b-q',
      expect.objectContaining({ text: ONE_CHAT_TEXT.next, intent: 'fit', attachments: [{ kind: 'file', id: 'src-1' }] }),
      expect.anything(),
    )
  })

  it('releases the queue when reattach comes back empty and does not add a done row', async () => {
    botApi.bots.send.mockImplementation(() => frames(live('t1', 1, ONE_CHAT_TEXT.helloFirst)))
    botApi.bots.follow.mockImplementation(() => frames())
    send('b-204', ONE_CHAT_TEXT.one)
    send('b-204', ONE_CHAT_TEXT.two, undefined, 'calendar')
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(chat('b-204').items.some((item) => item.type === 'worked')).toBe(false)
    expect(botApi.bots.send).toHaveBeenLastCalledWith('b-204', expect.objectContaining({ text: ONE_CHAT_TEXT.two, intent: 'calendar' }), expect.anything())
  })

  it('keeps the queue when the stream drops and does not read the drop as done', async () => {
    botApi.bots.send.mockImplementationOnce(() => frames(live('t1', 1, ONE_CHAT_TEXT.helloFirst)))
    botApi.bots.follow.mockImplementation(() => scripted<Wire>({ wait: dropped }))
    send('b-drop', ONE_CHAT_TEXT.one)
    send('b-drop', ONE_CHAT_TEXT.two, undefined, 'fit')
    await vi.waitFor(() => expect(botApi.bots.follow).toHaveBeenCalledTimes(2))
    expect(botApi.bots.send).toHaveBeenCalledTimes(1)
    expect(chat('b-drop').working).toBeNull()
    expect(chat('b-drop').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.two])
    expect(chat('b-drop').items.some((item) => item.type === 'worked')).toBe(false)
  })

  it('sends the held line before the one typed after a drop', async () => {
    botApi.bots.send.mockImplementationOnce(() => frames(live('t1', 1, ONE_CHAT_TEXT.helloFirst)))
    botApi.bots.send.mockImplementation(() => scripted<Wire>({ value: live('t2', 1, STATUS_COPY.think, 'status') }, { wait: hang }))
    botApi.bots.follow
      .mockImplementationOnce(() => scripted<Wire>({ wait: dropped }))
      .mockImplementation((_id: string, after?: number) => frames(live('t1', (after ?? 0) + 1, '', 'done')))
    send('b-next', ONE_CHAT_TEXT.one)
    send('b-next', ONE_CHAT_TEXT.two, undefined, 'fit')
    send('b-next', ONE_CHAT_TEXT.three)
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(botApi.bots.send).toHaveBeenLastCalledWith('b-next', expect.objectContaining({ text: ONE_CHAT_TEXT.two, intent: 'fit' }), expect.anything())
    expect(chat('b-next').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.three])
  })

  it('sends the held line first when the reattach follow drops too', async () => {
    botApi.bots.send.mockImplementation(() => frames(live('t1', 1, ONE_CHAT_TEXT.helloFirst)))
    botApi.bots.follow.mockImplementation(() => scripted<Wire>({ wait: dropped }))
    send('b-twice', ONE_CHAT_TEXT.one)
    send('b-twice', ONE_CHAT_TEXT.two, undefined, 'fit')
    await vi.waitFor(() => expect(botApi.bots.follow).toHaveBeenCalledTimes(2))
    expect(chat('b-twice').working).toBeNull()
    expect(chat('b-twice').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.two])
    expect(botApi.bots.send).toHaveBeenCalledTimes(1)
    send('b-twice', ONE_CHAT_TEXT.three)
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(botApi.bots.send).toHaveBeenLastCalledWith('b-twice', expect.objectContaining({ text: ONE_CHAT_TEXT.two, intent: 'fit' }), expect.anything())
    expect(chat('b-twice').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.three])
  })

  it('sends the held line before the one typed after a stop', async () => {
    let release!: () => void
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    botApi.bots.send.mockImplementationOnce(() =>
      scripted<Wire>({ value: live('t', 1, STATUS_COPY.think, 'status') }, { wait: () => gate }, { value: { type: 'cancelled', resumable: false, seq: 2, at, turn: 't' } }),
    )
    botApi.bots.send.mockImplementation(() => scripted<Wire>({ value: live('t2', 1, STATUS_COPY.think, 'status') }, { wait: hang }))
    botApi.bots.cancel.mockResolvedValue({ status: 'CANCELLED', resumable: false })
    send('b-stop', ONE_CHAT_TEXT.one)
    await vi.waitFor(() => expect(chat('b-stop').working?.verbs).toEqual([STATUS_COPY.think]))
    send('b-stop', ONE_CHAT_TEXT.two, undefined, 'fit')
    stop('b-stop')
    await vi.waitFor(() => expect(chat('b-stop').working).toBeNull())
    send('b-stop', ONE_CHAT_TEXT.three)
    expect(botApi.bots.send).toHaveBeenCalledTimes(1)
    expect(chat('b-stop').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.two, ONE_CHAT_TEXT.three])
    release()
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    expect(botApi.bots.send).toHaveBeenLastCalledWith('b-stop', expect.objectContaining({ text: ONE_CHAT_TEXT.two, intent: 'fit' }), expect.anything())
    expect(chat('b-stop').queue.map((item) => item.text)).toEqual([ONE_CHAT_TEXT.three])
  })

  it('does not abort the run that replaced the one being cancelled', async () => {
    let releaseA!: () => void
    const gateA = new Promise<void>((resolve) => {
      releaseA = resolve
    })
    let resolveCancel!: () => void
    botApi.bots.cancel.mockReturnValue(new Promise((resolve) => {
      resolveCancel = () => resolve({ status: 'CANCELLED' })
    }))
    const signals: AbortSignal[] = []
    botApi.bots.send
      .mockImplementationOnce((_id: string, _body: unknown, signal: AbortSignal) =>
        scripted<Wire>({ wait: () => signals.push(signal) }, { value: live('t', 1, STATUS_COPY.think, 'status') }, { wait: () => gateA }, { value: live('t', 2, '', 'done') }),
      )
      .mockImplementationOnce((_id: string, _body: unknown, signal: AbortSignal) =>
        scripted<Wire>({ wait: () => signals.push(signal) }, { value: live('t2', 1, STATUS_COPY.think, 'status') }, { wait: hang }),
      )
    send('b-cancel', ONE_CHAT_TEXT.one)
    await vi.waitFor(() => expect(signals).toHaveLength(1))
    stop('b-cancel')
    releaseA()
    await vi.waitFor(() => expect(chat('b-cancel').working).toBeNull())
    send('b-cancel', ONE_CHAT_TEXT.two)
    await vi.waitFor(() => expect(signals).toHaveLength(2))
    resolveCancel()
    await Promise.resolve()
    expect(signals[1]!.aborted).toBe(false)
    expect(chat('b-cancel').working).not.toBeNull()
  })

  it('resends each bot its own held run when consent is granted', async () => {
    botApi.bots.send.mockImplementation(() => {
      throw new ApiError('consent', 'CONSENT_REQUIRED', 403)
    })
    send('b-a', ONE_CHAT_TEXT.one, undefined, 'fit')
    send('b-b', ONE_CHAT_TEXT.two, undefined, 'calendar')
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(2))
    botApi.bots.send.mockImplementation(() => frames(live('t', 1, '', 'done')))
    grantConsent()
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalledTimes(4))
    const bodies = botApi.bots.send.mock.calls.slice(2).map((call) => [call[0], (call[1] as TextRow).text])
    expect(bodies).toEqual([
      ['b-a', ONE_CHAT_TEXT.one],
      ['b-b', ONE_CHAT_TEXT.two],
    ])
  })

  it('runs the held retry once consent is granted, and drops it on later', () => {
    const retry = vi.fn()
    askConsentThen(retry)
    expect(useConsentPrompt.getState().open).toBe(true)
    laterConsent()
    grantConsent()
    expect(retry).not.toHaveBeenCalled()
    askConsentThen(retry)
    grantConsent()
    expect(retry).toHaveBeenCalledTimes(1)
  })

  it('sends the composer chip material as an attachment ref', async () => {
    botApi.bots.send.mockImplementation(() => frames(live('t', 1, '', 'done')))
    attach('b-mat' as BotId, { kind: 'posting', id: 'p-9', title: ONE_CHAT_TEXT.moapayServer })
    send('b-mat', ONE_CHAT_TEXT.lookAtPosting, ONE_CHAT_TEXT.moapayServer)
    await vi.waitFor(() => expect(botApi.bots.send).toHaveBeenCalled())
    expect(botApi.bots.send.mock.calls.at(-1)![1]).toMatchObject({ attachments: [{ kind: 'posting', id: 'p-9' }] })
    useDraftStore.setState({ byBot: {} })
  })
})
