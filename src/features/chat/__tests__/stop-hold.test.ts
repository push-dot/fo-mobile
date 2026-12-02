import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { emptyChat } from '../utils/reducer'
import { STOPPING_TEXT } from '../constants'
import { STOP_HOLD_TEXT } from './constants'

const api = vi.hoisted(() => ({ conversations: {}, me: {} }))
const dev = vi.hoisted(() => ({ transport: undefined as object | undefined }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))
vi.mock('@/shared/infrastructure', () => ({ devOverrides: () => ({ chatTransport: () => dev.transport }), api, botApi: { bots: {} }, http: {}, hapticImpactLight: vi.fn(), hapticNotify: vi.fn() }))
vi.mock('@/features/chat', async () => ({ ...(await import('../api/fetchers')), ...(await import('../api/schemas')), ...(await import('../stores')) }))
vi.mock('@/features/sources', () => ({ sourcesApi: {} }))
vi.mock('@/shared/infrastructure/api-client', () => ({ http: {} }))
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
const { holdMockStop, installChatMock, mockChatTransport, nextMockStep } = await import('@/mock/chat-transport')
installChatMock()
dev.transport = mockChatTransport
const engine = createChatRunEngine(new QueryClient())
const { stop } = engine

const prime = () => engine.edit('c1', () => ({ ...emptyChat, working: { verbs: [STOP_HOLD_TEXT.readingRequirements], startedAt: 1 }, runStartedAt: 1 }))

describe('a held mock stop (ChatBotStatusStopped)', () => {
  it('stays on the stopping status until step-next, then ends once', async () => {
    prime()
    holdMockStop()
    const done = stop('c1')
    expect(engine.chat('c1')!.working?.verbs).toEqual([STOPPING_TEXT])
    nextMockStep()
    await done
    expect(engine.chat('c1')!.working).toBeNull()
    expect(engine.chat('c1')!.items.at(-1)).toMatchObject({ type: 'notice', notice: { kind: 'stopped' } })
  })

  it('ends at once when no hold was asked for', async () => {
    prime()
    await stop('c1')
    expect(engine.chat('c1')!.working).toBeNull()
  })
})
