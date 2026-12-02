import { QueryClient } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { emptyChat } from '../utils/reducer'
import { QS_COPY, TONE_COPY } from '../constants'
import { DRAFT_TEXT } from './constants'

const botApi = vi.hoisted(() => ({
  bots: {
    get: vi.fn(),
    transcript: vi.fn(),
    send: vi.fn(),
    follow: vi.fn(),
    cancel: vi.fn(),
    answer: vi.fn(),
    remove: vi.fn(),
    clearChat: vi.fn(),
  },
}))
const api = vi.hoisted(() => ({
  conversations: { cancel: vi.fn(), stream: vi.fn(), follow: vi.fn(), resolveApproval: vi.fn(), messages: vi.fn(), turns: vi.fn() },
  me: { updateSettings: vi.fn() },
}))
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

const { appendDraftText, attach, attachDraftChip, attachDraftFile, clearDraft, detachDraft, setDraftText, useDraftStore } = await import('../stores')
const { createChatRunEngine } = await import('../hooks')
const qc = new QueryClient()
const engine = createChatRunEngine(qc)
const { botHeaderMenu } = await import('../utils/header-menu')

const file = { uri: 'file:///a.pdf', name: 'a.pdf', mimeType: 'application/pdf', size: 4 }
const user = { type: 'user' as const, id: 'u', text: DRAFT_TEXT.question }

beforeEach(() => {
  vi.clearAllMocks()
  qc.clear()
  useDraftStore.setState({ byBot: {} })
  botApi.bots.clearChat.mockResolvedValue(undefined)
  botApi.bots.remove.mockResolvedValue(undefined)
})

describe('draft per bot', () => {
  it('lands a material on the bot that opened the sheet', () => {
    appendDraftText('b1', DRAFT_TEXT.resumePdf)
    appendDraftText('b2', DRAFT_TEXT.otherPosting)
    appendDraftText('b1', QS_COPY.linkLabel)
    expect(useDraftStore.getState().byBot.b1?.text).toBe(DRAFT_TEXT.resumeWithLink)
    expect(useDraftStore.getState().byBot.b2?.text).toBe(DRAFT_TEXT.otherPosting)
    expect(useDraftStore.getState().byBot.local).toBeUndefined()
  })

  it('attaches a file, then detaches it without clearing the text', () => {
    setDraftText('b1', DRAFT_TEXT.messageToSend)
    attachDraftFile('b1', file)
    expect(useDraftStore.getState().byBot.b1).toMatchObject({ text: DRAFT_TEXT.messageToSend, file, chip: undefined })
    detachDraft('b1')
    expect(useDraftStore.getState().byBot.b1).toEqual({ text: DRAFT_TEXT.messageToSend })
  })

  it('puts a material chip on that bot only', () => {
    setDraftText('b2', TONE_COPY.asIs)
    attach('b1' as never, { kind: 'document', id: 'd1', title: DRAFT_TEXT.kimSeojunResumePdf })
    expect(useDraftStore.getState().byBot.b1?.chip).toBe(DRAFT_TEXT.kimSeojunResumePdf)
    expect(useDraftStore.getState().byBot.b1?.file).toBeUndefined()
    expect(useDraftStore.getState().byBot.b2?.text).toBe(TONE_COPY.asIs)
    attachDraftChip('b1', DRAFT_TEXT.otherMaterial, 'document')
    detachDraft('b1')
    expect(useDraftStore.getState().byBot.b1?.chip).toBeUndefined()
  })

  it('drops the draft after a send clears it', () => {
    setDraftText('local', DRAFT_TEXT.home)
    clearDraft('local')
    expect(useDraftStore.getState().byBot.local).toBeUndefined()
  })
})

describe('header destructive actions', () => {
  beforeEach(() => {
    engine.edit('b1', () => ({ ...emptyChat, items: [user] }))
    setDraftText('b1', DRAFT_TEXT.noteToLeave)
  })

  it('clears a Push Bot chat locally once the server cleared it', () => {
    engine.clearLocal('b1')
    expect(engine.chat('b1')).toEqual(emptyChat)
    expect(useDraftStore.getState().byBot.b1).toBeUndefined()
  })

  it('forgets a deleted company bot locally', () => {
    engine.removeLocal('b1')
    expect(engine.chat('b1')).toBeUndefined()
    expect(useDraftStore.getState().byBot.b1).toBeUndefined()
  })

  it('offers clear on Push Bot and delete on company bots only', () => {
    expect(botHeaderMenu('push').map((i) => i.id)).toContain('clear')
    expect(botHeaderMenu('push').map((i) => i.id)).not.toContain('delete')
    expect(botHeaderMenu('company').map((i) => i.id)).toContain('delete')
    expect(botHeaderMenu('company').map((i) => i.id)).not.toContain('clear')
  })
})
