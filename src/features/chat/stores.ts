import { create } from 'zustand'
import type { Attachment, AttachmentKind, BotId, LocalActivity } from '@/features/bots'
import type { PickedFile } from '@/features/sources'
import type { ConsentFlow, Draft, PendingOpen, BotSendsState, DraftStoreState, OlderCursorsState, ReadingStoreState, ReviewPageState } from './types'
import { withMaterial } from './utils/draft'

const NO_CONSENT_FLOW: Omit<ConsentFlow, 'open'> = { pendingOpen: null, retry: null }

export const useConsentPrompt = create<ConsentFlow>(() => ({ open: false, ...NO_CONSENT_FLOW }))

export const askConsent = () => {
  if (!useConsentPrompt.getState().open) useConsentPrompt.setState({ open: true })
}

export const askConsentThen = (retry: () => void) => {
  useConsentPrompt.setState({ retry })
  askConsent()
}

export const holdOpen = (pendingOpen: PendingOpen) => useConsentPrompt.setState({ pendingOpen })

export const resetConsentPrompt = () => useConsentPrompt.setState({ open: false, ...NO_CONSENT_FLOW })

export const consentTurnedOff = () => useConsentPrompt.setState({ open: false })

export const dismissConsent = () => useConsentPrompt.setState({ open: false })

export const takeConsentPrompt = () => {
  const { pendingOpen, retry } = useConsentPrompt.getState()
  resetConsentPrompt()
  return { open: pendingOpen, retry }
}

const EMPTY_DRAFT: Draft = { text: '' }

export const useDraftStore = create<DraftStoreState>(() => ({ byBot: {} }))

const withoutDraft = (byBot: Record<string, Draft>, id: string) => {
  const { [id]: _, ...rest } = byBot
  return { byBot: rest }
}

export const setDraftText = (id: string, text: string) => {
  useDraftStore.setState((s) => {
    const current = s.byBot[id] ?? EMPTY_DRAFT
    if (!text && !current.file && !current.chip) return s.byBot[id] ? withoutDraft(s.byBot, id) : s
    return { byBot: { ...s.byBot, [id]: { ...current, text } } }
  })
}

export const appendDraftText = (id: string, text: string) => {
  useDraftStore.setState((s) => ({ byBot: withMaterial(s.byBot, id, text, EMPTY_DRAFT) }))
}

export const attachDraftFile = (id: string, file: PickedFile) => {
  useDraftStore.setState((s) => {
    const current = s.byBot[id] ?? EMPTY_DRAFT
    return { byBot: { ...s.byBot, [id]: { ...current, file, chip: undefined, chipKind: undefined, chipId: undefined } } }
  })
}

export const attachDraftChip = (id: string, chip: string, chipKind: AttachmentKind, chipId?: string) => {
  useDraftStore.setState((s) => {
    const current = s.byBot[id] ?? EMPTY_DRAFT
    return { byBot: { ...s.byBot, [id]: { ...current, chip, chipKind, chipId, file: undefined } } }
  })
}

export const detachDraft = (id: string) => {
  useDraftStore.setState((s) => {
    const current = s.byBot[id]
    if (!current) return s
    if (!current.text) return withoutDraft(s.byBot, id)
    return { byBot: { ...s.byBot, [id]: { text: current.text } } }
  })
}

export const clearDraft = (id: string) => useDraftStore.setState((s) => (s.byBot[id] ? withoutDraft(s.byBot, id) : s))

export const attach = (botId: BotId, attachment: Attachment) => attachDraftChip(botId, attachment.title, attachment.kind, attachment.id)

export const resetDrafts = () => useDraftStore.setState({ byBot: {} })

export const useBotSends = create<BotSendsState>(() => ({ count: 0 }))

export const onBotSend = (listener: () => void) =>
  useBotSends.subscribe(() => {
    try {
      listener()
    } catch {}
  })

export const announceBotSend = () => useBotSends.setState((s) => ({ count: s.count + 1 }))

export const useOlderCursors = create<OlderCursorsState>(() => ({ byBot: {} }))

export const olderCursorOf = (id: string) => useOlderCursors.getState().byBot[id]

export const hasOlder = (id: string) => !!olderCursorOf(id)

export const setOlderCursor = (id: string, cursor: string | null) => useOlderCursors.setState((s) => ({ byBot: { ...s.byBot, [id]: cursor } }))

export const forgetOlderCursor = (id: string) =>
  useOlderCursors.setState((s) => {
    if (!(id in s.byBot)) return s
    const { [id]: _, ...byBot } = s.byBot
    return { byBot }
  })

export const resetOlderCursors = () => useOlderCursors.setState({ byBot: {} })

const NONE: Readonly<Record<BotId, LocalActivity>> = {}

export const useReadingStore = create<ReadingStoreState>(() => ({ byBot: NONE }))

export const setReading = (id: BotId, reading: boolean) => {
  useReadingStore.setState(({ byBot }) => {
    if (!!byBot[id] === reading) return { byBot }
    if (reading) return { byBot: { ...byBot, [id]: { reading: true } } }
    const { [id]: _, ...rest } = byBot
    return { byBot: rest }
  })
}

export const useReviewPage = create<ReviewPageState>(() => ({ request: null }))
