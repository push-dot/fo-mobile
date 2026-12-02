import type { DataEnvelope } from '@push/api-client'
import type { Account, ChatDoc, ChatItem, ChatRunEngine, ChatTransport, QsData, RunInput, StreamEnd, Step } from '@/features/chat'
import { fetchTranscript, fromFirst, fromStream, openedChat, setOlderCursor } from '@/features/chat'
import { http } from '@/shared/infrastructure/api-client'
import { emptyIterable, lazyIterable } from '@/shared/infrastructure/lazy-iterable'
import { onSessionCleared } from '@/shared/infrastructure/session-events'
import { GATED_STEP } from './gated-step'
import { mockOverrides } from './toggles'
import { MOCK_OLDER_CURSOR } from './constants'
import type { MockCancelResult, MockChatLive, MockScriptCursor } from './types'

const data = async <T>(p: Promise<DataEnvelope<T>>) => (await p).data

const live: MockChatLive = { openGate: null, holdStop: false, engine: null }

export const mockChatEngine = () => live.engine

export const nextMockStep = () => live.openGate?.()

export const holdMockStop = () => {
  live.holdStop = true
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms)
    signal.addEventListener('abort', () => (clearTimeout(t), reject(new Error('aborted'))), { once: true })
  })

const gated = (signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    live.openGate = () => {
      live.openGate = null
      resolve()
    }
    signal.addEventListener('abort', () => live.openGate?.(), { once: true })
  })

const scripted = (run: RunInput, signal: AbortSignal, end: StreamEnd) => {
  const frames = lazyIterable<Step['frame']>(() => {
    const st: MockScriptCursor = { at: 0 }
    return {
      step: async (emit) => {
        st.steps ??= await data(http.post<DataEnvelope<Step[]>>('chat/runs', { body: run }))
        const step = st.steps[st.at]
        if (!step) return false
        st.at += 1
        if (step.wait === GATED_STEP) await gated(signal)
        else await sleep(step.wait, signal)
        emit(step.frame)
        return true
      },
    }
  })
  return fromStream(frames, emptyIterable, end, undefined, Date.now)
}

const resumable = (id: string) => (live.engine?.chat(id)?.items ?? []).some((item) => item.type === 'surface' && item.kind === 'todo')

const cancel = (id: string) => {
  const result = { resumable: resumable(id) }
  if (!live.holdStop) return Promise.resolve(result)
  live.holdStop = false
  return new Promise<MockCancelResult>((resolve) => {
    live.openGate = () => {
      live.openGate = null
      resolve(result)
    }
  })
}

export const mockChatTransport: Partial<ChatTransport> = {
  docs: () => data(http.get<DataEnvelope<ChatDoc[]>>('chat/docs')),
  account: () => data(http.get<DataEnvelope<Account>>('chat/account')),
  quickStart: (key) => data(http.get<DataEnvelope<QsData>>(`chat/quick-starts/${key}`)),
  upload: async () => {
    if (mockOverrides.uploadFails()) throw new Error('mock upload failed')
    return null
  },
  events: (run, signal, end) => scripted(run, signal, end),
  cancel,
  followsLive: false,
  stopAborts: true,
  attach: (engine) => {
    live.engine = engine
  },
}

export const installChatMock = () => {
  onSessionCleared(() => {
    live.openGate = null
    live.holdStop = false
  })
}

const openChat = async (engine: ChatRunEngine, id: string) => {
  const since = engine.epoch()
  if (!engine.isFresh(id, since)) return
  const page = await fetchTranscript(id)
  if (engine.isFresh(id, since)) engine.restore(id, openedChat(page))
}

export const showChatFrom = (id: string, type: ChatItem['type'], nth: number | 'last' = 1) => {
  const engine = live.engine
  if (!engine) return
  void openChat(engine, id).then(() => {
    setOlderCursor(id, MOCK_OLDER_CURSOR)
    engine.edit(id, (current) => ({ ...current, items: fromFirst(current.items, type, nth) }))
  })
}
