import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Bot, BotId } from '@/features/bots'
import type { Material } from '../types'

const nav = vi.hoisted(() => ({ push: vi.fn(), dismissTo: vi.fn() }))
const drafts = vi.hoisted(() => ({ byBot: {} as Record<string, string> }))
const toast = vi.hoisted(() => vi.fn())
vi.mock('expo-router', () => ({ router: nav, useNavigation: vi.fn() }))
vi.mock('react-native', () => ({ Alert: { alert: vi.fn() }, useWindowDimensions: vi.fn() }))
vi.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: vi.fn() }))
vi.mock('@/shared/components', () => ({ showToast: toast }))
vi.mock('@/shared/stores/toast-store', () => ({ showToast: toast }))
vi.mock('@/shared/infrastructure', () => ({ openUrl: vi.fn() }))
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/chat', () => ({ attach: (id: string, a: { title: string }) => void (drafts.byBot[id] = a.title) }))
vi.mock('@/features/bots', () => ({}))
vi.mock('../api/hooks', () => ({}))

const { useSendMaterial } = await import('../hooks')

const day = new Date(2026, 10, 2)
const file: Material = { kind: 'file', id: 'f1', title: 'a.pdf', mimeType: 'application/pdf', bytes: 1, pages: 1, madeBy: { by: 'user' }, updatedAt: day }
const bot = (id: string, kind: 'push' | 'company'): Bot =>
  ({ id: id as BotId, kind, name: id, muted: false, revision: 1, lastActivityAt: day, lastMessage: null, unread: false, activity: { phase: 'idle' }, ...(kind === 'company' ? { color: 'teal', postingId: null } : {}) }) as Bot

beforeEach(() => {
  vi.clearAllMocks()
  drafts.byBot = {}
})

describe('send a material to a bot', () => {
  it('from the bot home asks which bot and attaches nothing yet', () => {
    useSendMaterial().sendMaterial({ from: 'home' }, file)
    expect(toast).not.toHaveBeenCalled()
    expect(nav.push).toHaveBeenCalledWith('/materials/pick?kind=file&id=f1')
    expect(drafts.byBot).toEqual({})
  })

  it('from a bot attaches to that bot only and returns to its chat', () => {
    useSendMaterial().sendMaterial({ from: 'bot', botId: 'b1' as BotId }, file)
    expect(Object.keys(drafts.byBot)).toEqual(['b1'])
    expect(drafts.byBot.b1).toBe('a')
    expect(nav.dismissTo).toHaveBeenCalledWith('/bots/b1')
    expect(toast).not.toHaveBeenCalled()
  })

  it('the picked company bot gets the chip and its chat opens over the home', () => {
    useSendMaterial().sendToBot(bot('b2', 'company'), { kind: 'file', id: 'f1', title: 'a.pdf' })
    expect(Object.keys(drafts.byBot)).toEqual(['b2'])
    expect(nav.dismissTo).toHaveBeenCalledWith('/(app)/(stack)/(tabs)/(bots)/bots')
    expect(nav.push).toHaveBeenCalledWith('/bots/b2')
    expect(toast).not.toHaveBeenCalled()
  })

  it('the Push Bot opens by its address, the chip is under its id', () => {
    useSendMaterial().sendToBot(bot('p1', 'push'), { kind: 'file', id: 'f1', title: 'a.pdf' })
    expect(drafts.byBot.p1).toBe('a.pdf')
    expect(nav.push).toHaveBeenCalledWith('/bots/push')
  })
})
