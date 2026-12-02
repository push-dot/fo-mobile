import { useQueryClient, type QueryClient } from '@tanstack/react-query'
import { router, useLocalSearchParams } from 'expo-router'
import { createContext, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Keyboard, Platform } from 'react-native'
import { ApiError, QueueBusyError, type A2uiAnswerContext, type BotContract, type ChatIntent } from '@push/api-client'
import { PAYMENTS_CLOSED_MESSAGE, paymentsOpen, usePersonalPurchase } from '@/features/billing'
import { useMarkBotRead, useBots, type Bot, type BotId, type LocalActivity } from '@/features/bots'
import { isConsentRequired, useConsents } from '@/features/consent'
import type { PickedFile } from '@/features/sources'
import { useSessionUser } from '@/features/auth'
import { MAX_BYTES, SIZE_LIMIT, useBookmarkList, useConvertDocument, useMyLinks } from '@/features/my'
import { TOAST_ABOVE } from '@/shared/components'
import { alertFailure, askConfirm } from '@/shared/dialogs/alert'
import { useDebouncedQuery } from '@/shared/hooks/use-debounced-query'
import { useFlowState } from '@/shared/hooks/use-flow-state'
import { showToast } from '@/shared/stores/toast-store'
import { hapticImpactLight, hapticNotify, onSessionCleared, pickDocument, readClipboard, shareBytes } from '@/shared/infrastructure'
import { showChoiceModal } from '@/shared/navigation'
import { displayName } from '@/shared/utils'
import type { MascotColor } from '@/theme/types'
import { accountPath, botChatPath, botProfilePath, materialPickerPath, postingPath, pushDocPath, quickStartPath, ROUTES } from '@/shared/navigation/routes'
import { chatTransport, fetchBotId, fetchTranscript } from './api/fetchers'
import { chatCache, useArtifactOpen, useChat, useChatAccount, useChatCache, useChatDocs, useClearChat, useFileShare, useFindInChat, useMentionBookmarks, useMyProfile, useOlderTurns, useRemoveBot, useShareBusy } from './api/hooks'
import { openedChat } from './api/schemas'
import {
  ATTACH_REJECTED,
  BOT_GREETS,
  CHAT_ATTACHMENT_OPTIONS,
  CHAT_ATTACHMENT_OPTIONS_ANDROID,
  CHAT_ROUTES,
  CHAT_RUN_FLOW_KEY,
  CHAT_STOP_FAILED,
  CHAT_STOP_FORBIDDEN,
  DISCONNECT_REASON,
  FIND_DEBOUNCE_MS,
  HTTP_STATUS,
  MATERIAL_CHANGE_COPY,
  MATERIAL_PICKER_COPY,
  MATERIAL_RECENT,
  OPEN_FILE_FAILED,
  OPEN_REST_MS,
  PUSH_ADDRESS,
  PUSH_MASCOT_COLOR,
  RUN_ITEM_PREFIX,
  SAY_FOCUS_DELAY_MS,
  START_CHAT_FAILED,
  STOPPING_TEXT,
  TOKEN_FLUSH_MS,
  TRY_LATER,
  UPLOAD_ERROR_CODE,
  UPLOAD_ERROR_TEXT,
} from './constants'
import {
  announceBotSend,
  appendDraftText,
  askConsent,
  attachDraftFile,
  clearDraft,
  forgetOlderCursor,
  hasOlder,
  holdOpen,
  olderCursorOf,
  resetConsentPrompt,
  resetDrafts,
  resetOlderCursors,
  setOlderCursor,
  setReading,
  takeConsentPrompt,
  useDraftStore,
  useReadingStore,
  useReviewPage,
} from './stores'
import type { A2uiLocal, ChatEvent, ChatItem, ChatLeading, ChatRunEngine, ChatState, ChoiceRow, CreditAction, FindStep, HeaderMenuId, HeldMessage, HeaderMenuTarget, MentionGroup, OpenChatState, OpenedChat, Outgoing, Paint, PendingOpen, ReadOffAction, ReviewPageRequest, RunListener, RunPhase, SeqMark, SharedBytes, StreamEnd, SharedFile, SurfaceItem, ThreadRow, RunSignal, RowMotionValue, FindHighlightValue, ChatFailureExtra, RunAttempt, ArtifactFile, FindHit, InstantParams, ThreadRowsInput, MaterialSectionLabels, ChatFind, RunContext, RunInput } from './types'
import { isChatAttachment } from './utils/attachment'
import { addLabel, materialPickerTarget, materialSections, pickedTitles, toggleId } from './utils/material-picker'
import { botHeaderMenu, clearChatConfirm, deleteBotConfirm } from './utils/header-menu'
import { creditBanner, unseenBotMessages } from './utils/header-state'
import { meView } from './utils/me'
import { mentionGroups } from './utils/mention-groups'
import { docMeta, postingMeta } from './utils/quick-start-data'
import { copiedLink } from './utils/quick-start-form'
import { instantRun } from './utils/quick-start-instant'
import { applyEvent, emptyChat } from './utils/reducer'
import { fileOf, nameOf, withChipMaterial, withEvidence, withoutFile } from './utils/run-input'
import { errorText } from './utils/stream'
import { createTokenBatch } from './utils/token-batch'
import { cacheName } from './utils/cache-name'
import { shareErrorText } from './utils/share'
import { sameSkeleton } from './utils/skeleton'
import { isStopping } from './utils/status-line'
import { hasMaterialRow } from './utils/surface'
import { runSurfaceAction } from './utils/surface-action'
import { greetingRows, lastRowId, threadRows } from './utils/thread-rows'
import { hitOf, matchLabel, prependOlder, revealMatch, stepMatch } from './utils/find'
import { isUsageExhausted } from './utils/usage'
import { paymentGate } from './utils/plan'

export const ChatBotColor = createContext<MascotColor>(PUSH_MASCOT_COLOR)

export const RowMotion = createContext<RowMotionValue | null>(null)

export const FindHighlight = createContext<FindHighlightValue>({ query: '' })

export const FindPaint = createContext<Paint | null>(null)

export const FindDrawn = createContext<ReadonlySet<string>>(new Set())

const schedule = typeof requestAnimationFrame === 'function' ? (fn: () => void) => requestAnimationFrame(fn) : (fn: () => void) => setTimeout(fn, TOKEN_FLUSH_MS)

const stopFailure = (error: unknown) => (error instanceof ApiError && error.status === HTTP_STATUS.forbidden ? CHAT_STOP_FORBIDDEN : CHAT_STOP_FAILED)

export const createChatRunEngine = (qc: QueryClient): ChatRunEngine => {
  const cache = chatCache(qc)
  const runs = new Map<string, AbortController>()
  const heldQueues = new Map<string, HeldMessage[]>()
  const heldRuns = new Map<string, RunInput>()
  const halting = new Set<string>()
  const listeners = new Set<RunListener>()
  const era = { epoch: 0 }

  const get = (id: string) => cache.get(id) ?? emptyChat

  const tell = (id: string, signal: RunSignal) => {
    for (const listener of listeners) listener(id, signal)
  }

  const setChatEvent = (id: string, e: ChatEvent) => {
    cache.update(id, (chat) => applyEvent(chat ?? emptyChat, e))
    tell(id, e)
  }

  const tokenBatch = createTokenBatch((id, text) => setChatEvent(id, { type: 'token', text }), schedule)

  const dispatch = (id: string, e: ChatEvent) => {
    if (e.type === 'token') {
      tokenBatch.push(id, e.text)
      return
    }
    tokenBatch.flushNow(id)
    setChatEvent(id, e.type === 'status' && e.at === undefined ? { ...e, at: Date.now() } : e)
  }

  const failWith = (id: string, text: string, extra: ChatFailureExtra) =>
    dispatch(id, { type: 'error', id: `${RUN_ITEM_PREFIX.error}${Date.now()}`, text, ...extra })

  const withUpload = async (input: Outgoing): Promise<RunInput | undefined> => {
    if (!input.file || input.kind !== 'send') return withoutFile(input) as RunInput
    try {
      const source = await chatTransport().upload(input.file)
      if (!source) return withoutFile(input)
      tell(input.conversationId, { type: 'uploaded', source })
      return withEvidence(withoutFile(input), source.id)
    } catch {
      return undefined
    }
  }

  const streamingPiece = (id: string) => {
    const last = get(id).items.at(-1)
    return last?.type === 'agentText' ? last.id : undefined
  }

  const clearWorking = (id: string) => cache.update(id, (chat) => chat && { ...chat, working: null, runStartedAt: null })

  const launch = (id: string, next: HeldMessage) => {
    dispatch(id, { type: 'user', id: `${RUN_ITEM_PREFIX.user}${Date.now()}`, text: next.text, attachment: next.attachment })
    void startRun({ kind: 'send', conversationId: id, interrupted: get(id).interrupted, ...next })
  }

  const flush = (id: string) => {
    const s = get(id)
    const q = heldQueues.get(id)
    if (!q?.length || s.working || s.waiting || runs.has(id)) return
    const next = q.shift()!
    if (!q.length) heldQueues.delete(id)
    dispatch(id, { type: 'dequeue' })
    launch(id, next)
  }

  const reattach = (id: string, after: number, piece: string | undefined) =>
    void startRun({ kind: 'follow', conversationId: id, after, piece: streamingPiece(id) ?? piece, reattach: true })

  const failRun = (id: string, input: Outgoing, run: RunInput | undefined, err: unknown, seen: SeqMark) => {
    if (isConsentRequired(err)) {
      heldRuns.set(id, run ?? (withoutFile(input) as RunInput))
      clearWorking(id)
      askConsent()
      return false
    }
    const apiError = err instanceof ApiError ? err : undefined
    if (!apiError) {
      if (seen.seq !== undefined && !input.reattach) reattach(id, seen.seq, input.kind === 'follow' ? input.piece : undefined)
      else failWith(id, errorText(), { reason: DISCONNECT_REASON })
      return false
    }
    const retryAfter = err instanceof QueueBusyError ? err.retryAfterSec : apiError.details?.retryAfterSec
    failWith(id, errorText(apiError.code, typeof retryAfter === 'number' ? retryAfter : undefined, apiError.details?.reason), { code: apiError.code })
    return true
  }

  const consume = async (id: string, ctrl: AbortController, run: RunInput, end: StreamEnd, seen: SeqMark) => {
    for await (const e of chatTransport().events(run, ctrl.signal, end, seen, announceBotSend)) {
      if (ctrl.signal.aborted) return undefined
      dispatch(id, e.type === 'done' ? { ...e, at: Date.now() } : e)
    }
    if (ctrl.signal.aborted) return undefined
    if (end.reason === 'reattach-empty') clearWorking(id)
    return end.reason === 'reattach-empty' || end.reason === 'terminal'
  }

  const startRun = async (input: Outgoing) => {
    const id = input.conversationId
    const ctrl = new AbortController()
    runs.set(id, ctrl)
    dispatch(id, { type: 'start', at: Date.now() })
    const end: StreamEnd = { reason: 'no-seq' }
    const seen: SeqMark = {}
    const attempt: RunAttempt = {}
    try {
      attempt.run = await withUpload(input)
      if (ctrl.signal.aborted) return
      if (!attempt.run) {
        failWith(id, UPLOAD_ERROR_TEXT, { code: UPLOAD_ERROR_CODE })
        attempt.release = true
      } else attempt.release = await consume(id, ctrl, attempt.run, end, seen)
    } catch (err) {
      if (ctrl.signal.aborted) return
      attempt.release = failRun(id, input, attempt.run, err, seen)
    } finally {
      if (runs.get(id) === ctrl) runs.delete(id)
    }
    if (attempt.release) flush(id)
  }

  const enqueue = (id: string, message: HeldMessage) => {
    const q = heldQueues.get(id) ?? []
    q.push(message)
    heldQueues.set(id, q)
    dispatch(id, { type: 'queue', text: message.text, ...(message.file ? { file: message.file } : {}) })
  }

  const send = (id: string, text: string, attachment?: string | PickedFile, intent?: ChatIntent, context?: RunContext) => {
    const message: HeldMessage = {
      text,
      file: fileOf(attachment),
      attachment: nameOf(attachment),
      intent,
      context: withChipMaterial(useDraftStore.getState().byBot[id], attachment, context),
    }
    const s = get(id)
    if (s.working || runs.has(id) || (heldQueues.get(id)?.length ?? 0) > 0) {
      enqueue(id, message)
      if (!s.working && !s.waiting && !runs.has(id)) flush(id)
      return
    }
    if (s.waiting) dispatch(id, { type: 'answer', surfaceId: s.waiting, picked: [] })
    launch(id, message)
  }

  const answerSurface = (id: string, surfaceId: string, body: A2uiAnswerContext) => {
    if (get(id).waiting !== surfaceId) return
    dispatch(id, { type: 'answer', surfaceId, picked: body.optionIds ?? [body.optionId] })
    void startRun({ kind: 'resolve', conversationId: id, resolve: { approvalId: surfaceId, optionId: body.optionId, ...(body.optionIds ? { optionIds: body.optionIds } : {}) } })
  }

  const finishStop = (id: string, ctrl: AbortController | undefined, resumable: boolean) => {
    halting.delete(id)
    if (ctrl && runs.get(id) !== ctrl) return
    if (chatTransport().stopAborts) ctrl?.abort()
    dispatch(id, { type: 'stop', resumable })
  }

  const stop = async (id: string): Promise<string | undefined> => {
    if (halting.has(id)) return undefined
    const ctrl = runs.get(id)
    halting.add(id)
    const before = get(id).working?.verbs
    dispatch(id, { type: 'status', verbs: [STOPPING_TEXT] })
    try {
      finishStop(id, ctrl, (await chatTransport().cancel(id)).resumable)
      return undefined
    } catch (error) {
      if (error instanceof ApiError && error.status === HTTP_STATUS.conflict) {
        finishStop(id, ctrl, false)
        return undefined
      }
      halting.delete(id)
      if (before && isStopping(get(id).working)) dispatch(id, { type: 'status', verbs: before })
      return stopFailure(error)
    }
  }

  const busy = (id: string) => runs.has(id) || !!get(id).working || get(id).items.length > 0

  const forget = (id: string) => {
    forgetOlderCursor(id)
    cache.remove(id)
  }

  const dropRun = (id: string) => {
    tokenBatch.flushNow(id)
    runs.get(id)?.abort()
    runs.delete(id)
    heldQueues.delete(id)
    heldRuns.delete(id)
  }

  const laterConsent = () => {
    heldRuns.clear()
    resetConsentPrompt()
  }

  const engine: ChatRunEngine = {
    send,
    answerSurface,
    stop,
    chat: cache.get,
    edit: (id, change) => cache.set(id, change(get(id))),
    epoch: () => era.epoch,
    isFresh: (id, since) => since === era.epoch && !busy(id),
    restore: (id: string, opened: OpenedChat) => {
      setOlderCursor(id, opened.cursor)
      cache.set(id, opened.chat)
      if (opened.live && chatTransport().followsLive) void startRun({ kind: 'follow', conversationId: id, ...opened.live })
    },
    prepend: (id, older, nextCursor) => {
      setOlderCursor(id, nextCursor)
      cache.update(id, (chat) => {
        const current = chat ?? emptyChat
        return { ...current, items: prependOlder(current.items, older) }
      })
    },
    forget,
    dropRun,
    clearLocal: (id) => {
      forgetOlderCursor(id)
      dropRun(id)
      cache.set(id, emptyChat)
      clearDraft(id)
    },
    removeLocal: (id) => {
      dropRun(id)
      forget(id)
      clearDraft(id)
    },
    reset: () => {
      era.epoch += 1
      for (const id of new Set([...runs.keys(), ...cache.ids()])) tokenBatch.flushNow(id)
      for (const ctrl of runs.values()) ctrl.abort()
      runs.clear()
      heldQueues.clear()
      halting.clear()
      resetOlderCursors()
      cache.clear()
      resetDrafts()
      laterConsent()
    },
    releaseConsent: () => {
      const held = [...heldRuns.values()]
      heldRuns.clear()
      const { open, retry } = takeConsentPrompt()
      retry?.()
      for (const next of held) void startRun(next)
      return held.length ? null : open
    },
    laterConsent,
    onSignal: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
  chatTransport().attach?.(engine)
  return engine
}

export const useChatRunEngine = () => {
  const qc = useQueryClient()
  return useFlowState(CHAT_RUN_FLOW_KEY, () => createChatRunEngine(qc))
}

const NO_ITEMS: ChatItem[] = []

const pickWorking = (chat: ChatState) => chat.working
const pickWaiting = (chat: ChatState) => chat.waiting
const pickAwaiting = (chat: ChatState) => chat.awaiting
const pickQueue = (chat: ChatState) => chat.queue
const pickPhase = ({ working }: ChatState): RunPhase => (!working ? 'idle' : isStopping(working) ? 'stopping' : 'working')

export const useChatItems = (id: string) => {
  const kept = useRef(NO_ITEMS)
  return useChat(id, (chat) => {
    if (!sameSkeleton(kept.current, chat.items)) kept.current = chat.items
    return kept.current
  })
}

export const useLiveItem = (id: string, itemId: string) => useChat(id, (chat) => chat.items.findLast((i) => i.id === itemId))

export const useChatWorking = (id: string) => useChat(id, pickWorking)
export const useChatWaiting = (id: string) => useChat(id, pickWaiting)
export const useChatAwaiting = (id: string) => useChat(id, pickAwaiting)
export const useChatQueue = (id: string) => useChat(id, pickQueue)

export const useRunPhase = (id: string): RunPhase => useChat(id, pickPhase)

export const useLocalActivity = (): Readonly<Record<BotId, LocalActivity>> => useReadingStore((s) => s.byBot)

export const useReadWhileOpen = (bot: Bot | undefined, atBottom: boolean) => {
  const markRead = useMarkBotRead()
  const mark = useRef(markRead)
  const told = useRef<string | undefined>(undefined)
  useEffect(() => {
    mark.current = markRead
  })
  const id = bot?.id
  useEffect(() => {
    if (!id || !atBottom) return
    setReading(id, true)
    return () => setReading(id, false)
  }, [id, atBottom])
  const unread = bot?.unread
  const at = bot?.lastActivityAt.toISOString() ?? ''
  useEffect(() => {
    if (!bot || !unread || !atBottom || told.current === `${bot.id}@${at}`) return
    told.current = `${bot.id}@${at}`
    mark.current(bot)
  }, [bot, unread, at, atBottom])
}

const openBot = async (engine: ChatRunEngine, address: string) => {
  const since = engine.epoch()
  const id = await fetchBotId(address)
  if (!engine.isFresh(id, since)) return id
  const page = await fetchTranscript(id)
  if (!engine.isFresh(id, since)) return id
  engine.restore(id, openedChat(page))
  return id
}

export const useOpenBot = () => {
  const engine = useChatRunEngine()
  return (address: string) => openBot(engine, address)
}

const startChat = async (engine: ChatRunEngine, open: PendingOpen, replace?: boolean) => {
  try {
    const id = await openBot(engine, PUSH_ADDRESS)
    const path = botChatPath(id as BotId)
    if (replace) router.replace(path)
    else router.push(path)
    engine.send(id, open.message, open.attachment, open.intent, open.context)
  } catch (err) {
    if (isConsentRequired(err)) {
      holdOpen(open)
      askConsent()
      return
    }
    Alert.alert(START_CHAT_FAILED, TRY_LATER)
  }
}

export const useStartChat = () => {
  const engine = useChatRunEngine()
  return useCallback((open: PendingOpen, replace?: boolean) => startChat(engine, open, replace), [engine])
}

export const useGrantConsent = () => {
  const engine = useChatRunEngine()
  return useCallback(() => {
    const open = engine.releaseConsent()
    if (open) void startChat(engine, open)
  }, [engine])
}

export const useLaterConsent = () => useChatRunEngine().laterConsent

export const useForgetChat = () => useChatRunEngine().forget

const HAPTICS: Partial<Record<RunSignal['type'], () => void>> = {
  wait: () => void hapticImpactLight(),
  done: () => void hapticNotify('success'),
  error: () => void hapticNotify('warning'),
}

export const useChatRunEffects = () => {
  const cache = useChatCache()
  const engine = useChatRunEngine()
  useEffect(() => onSessionCleared(engine.reset), [engine])
  useEffect(
    () =>
      engine.onSignal((_, signal) => {
        if (signal.type === 'agentText' && signal.undo) cache.profileChanged()
        if (signal.type === 'uploaded') cache.sourceUploaded(signal.source)
        HAPTICS[signal.type]?.()
        if (signal.type === 'done') cache.accountChanged()
      }),
    [cache, engine],
  )
}

export const useStopRun = () => {
  const engine = useChatRunEngine()
  return (id: string) => {
    void hapticNotify('warning')
    void engine.stop(id).then((failure) => {
      if (failure) showToast({ message: failure })
    })
  }
}

export const useSendMessage = () => useChatRunEngine().send

export const useAnswerSurface = () => useChatRunEngine().answerSurface

const deliverFile = (file: SharedBytes) => shareBytes(cacheName(file.name), file.bytes, file.mimeType)

export const useShareFile = () => {
  const busy = useShareBusy()
  const share = useFileShare({ deliver: deliverFile, onError: (e) => showToast({ message: shareErrorText(e), bottom: TOAST_ABOVE.tabs }) })
  return {
    isPending: share.isPending,
    mutate: (f: SharedFile) => {
      if (!busy()) share.mutate(f)
    },
  }
}

export const useExportMyProfile = () => {
  const { data: me } = useMyProfile()
  const share = useShareFile()
  return {
    exporting: share.isPending,
    onExport: me ? () => share.mutate({ profile: true, name: me.displayName, photo: !!me.avatarUrl }) : undefined,
  }
}

export const useOpenArtifact = () => {
  const busy = useShareBusy()
  const open = useArtifactOpen({ deliver: deliverFile, onError: () => Alert.alert(OPEN_FILE_FAILED, TRY_LATER) })
  return {
    isPending: open.isPending,
    mutate: (file: ArtifactFile) => {
      if (!busy()) open.mutate(file)
    },
  }
}

export const useMe = () => {
  const sessionName = useSessionUser()?.displayName
  const profile = useMyProfile()
  return meView(profile.data, sessionName)
}

export const useMentionGroups = (): MentionGroup[] => {
  const bookmarks = useMentionBookmarks()
  const docs = useChatDocs()
  const links = useMyLinks(true)
  const [now] = useState(Date.now)
  return mentionGroups({ postings: bookmarks.data?.data ?? [], docs: docs.data ?? [], links: links.data?.data ?? [] }, now)
}

export const useLoadOlder = () => {
  const older = useOlderTurns()
  const engine = useChatRunEngine()
  return useCallback(
    async (id: string) => {
      const cursor = olderCursorOf(id)
      if (!cursor) return
      const page = await older(id, cursor)
      if (olderCursorOf(id) !== cursor) return
      engine.prepend(id, page.items, page.nextCursor)
    },
    [older, engine],
  )
}

export const useSettledLive = () => {
  const [live, setLive] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setLive(true), OPEN_REST_MS)
    return () => clearTimeout(timer)
  }, [])
  return live
}

export const useCopiedLink = (on: boolean) => {
  const [clip, setClip] = useState('')
  useEffect(() => {
    if (on) void readClipboard().then((text) => setClip(copiedLink(text)))
  }, [on])
  return clip
}

export const useLeaveChat = () => () => (router.canGoBack() ? router.back() : router.replace(ROUTES.home))

export const useShowReviewPage = () => (request: ReviewPageRequest) => {
  Keyboard.dismiss()
  useReviewPage.setState({ request })
  router.push(CHAT_ROUTES.review)
}

export const useAttachFile = () => async (target: string) => {
  const picked = await pickDocument(Platform.OS === 'android' ? CHAT_ATTACHMENT_OPTIONS_ANDROID : CHAT_ATTACHMENT_OPTIONS)
  const asset = picked.canceled ? undefined : picked.assets[0]
  if (!asset) return false
  if (!isChatAttachment(asset.name)) {
    alertFailure(ATTACH_REJECTED.title, ATTACH_REJECTED.body)
    return false
  }
  if ((asset.size ?? 0) > MAX_BYTES) {
    alertFailure(SIZE_LIMIT.title, SIZE_LIMIT.body)
    return false
  }
  attachDraftFile(target, { uri: asset.uri, name: asset.name, mimeType: asset.mimeType, size: asset.size })
  return true
}

export const useMaterialChange = (botId: string, onSay: () => void, enabled: boolean) => {
  const docs = useChatDocs(enabled)
  const bookmarks = useBookmarkList(enabled)
  const attachFile = useAttachFile()
  const latest = useRef({ onSay, docs: docs.data, bookmarks: bookmarks.data?.data })
  useEffect(() => {
    latest.current = { onSay, docs: docs.data, bookmarks: bookmarks.data?.data }
  })
  return (title: string) => {
    const now = () => latest.current
    const say = () => now().onSay()
    const pick = (label: string) => {
      appendDraftText(botId, label)
      say()
    }
    const seeAll = () => {
      say()
      router.push(materialPickerPath(botId as BotId))
    }
    const list = (heading: string, empty: string, rows: ChoiceRow[]) =>
      showChoiceModal({
        title: heading,
        ...(rows.length ? {} : { message: empty }),
        items: [
          ...rows.slice(0, MATERIAL_RECENT).map((r) => ({ label: r.label, sub: r.sub, onPress: () => pick(r.label) })),
          ...(rows.length > MATERIAL_RECENT ? [{ label: MATERIAL_CHANGE_COPY.seeAll, chevron: true, onPress: seeAll }] : []),
        ],
        onDismiss: say,
      })
    const docRows = () => (now().docs ?? []).map((d) => ({ label: displayName(d.fileName), sub: docMeta(d) }))
    const postingRows = () => (now().bookmarks ?? []).map((p) => ({ label: `${p.company} · ${p.title}`, sub: postingMeta(p, new Date()) }))
    const fromFile = () =>
      void attachFile(botId).then(say, () => {
        showToast({ message: TRY_LATER })
        say()
      })
    const fromLink = () =>
      showChoiceModal({
        title: MATERIAL_CHANGE_COPY.linkTitle,
        input: { placeholder: MATERIAL_CHANGE_COPY.linkPlaceholder, confirm: MATERIAL_CHANGE_COPY.linkConfirm, keyboardType: 'url', onSubmit: pick },
        onDismiss: say,
      })
    showChoiceModal({
      title: MATERIAL_CHANGE_COPY.title,
      message: displayName(title),
      items: [
        { label: MATERIAL_CHANGE_COPY.fromDocs, chevron: true, onPress: () => list(MATERIAL_CHANGE_COPY.docsTitle, MATERIAL_CHANGE_COPY.docsEmpty, docRows()) },
        { label: MATERIAL_CHANGE_COPY.fromBookmarks, chevron: true, onPress: () => list(MATERIAL_CHANGE_COPY.bookmarksTitle, MATERIAL_CHANGE_COPY.bookmarksEmpty, postingRows()) },
        { label: MATERIAL_CHANGE_COPY.fromFile, onPress: fromFile },
        { label: MATERIAL_CHANGE_COPY.fromLink, chevron: true, onPress: fromLink },
      ],
      onDismiss: say,
    })
  }
}

const openDocument = (documentId: string) => router.push(pushDocPath(documentId))

export const useSurfaceActions = (botId: string, onSay: () => void) => {
  const share = useShareFile()
  const convert = useConvertDocument(openDocument)
  const showReview = useShowReviewPage()
  const engine = useChatRunEngine()
  const materials = useChat(botId, (chat) => {
    const waiting = chat.items.find((item): item is SurfaceItem => item.type === 'surface' && item.id === chat.waiting)
    return !!waiting && hasMaterialRow(waiting)
  })
  const change = useMaterialChange(botId, onSay, materials)

  return (item: SurfaceItem, action: A2uiLocal) =>
    runSurfaceAction(engine.chat(botId) ?? emptyChat, item, action, {
      send: (text) => engine.send(botId, text),
      openDocument,
      openReview: (lines) => showReview({ lines }),
      openPlan: () => router.push(accountPath('plan')),
      openPosting: (postingId) => router.push(postingPath(postingId)),
      share: (documentId, name) => share.mutate({ documentId, ...(name ? { name } : {}) }),
      convert: (documentId) => {
        if (!convert.isPending) convert.mutate(documentId)
      },
      change: (label) => change(displayName(label)),
    })
}

const FAIL = Symbol('reveal-failed')

const reveal = async (engine: ChatRunEngine, botId: string, match: BotContract.TranscriptMatch, list: BotContract.TranscriptMatch[], at: number, loadOlder: (id: string) => Promise<void>) => {
  try {
    const id = await revealMatch(match, {
      items: () => engine.chat(botId)?.items ?? [],
      hasOlder: () => hasOlder(botId),
      loadOlder: () => loadOlder(botId),
    })
    return id === undefined ? undefined : { id, hit: hitOf(list, at) }
  } catch {
    return FAIL
  }
}

const NO_MATCHES: BotContract.TranscriptMatch[] = []

export const useFind = (botId: string): ChatFind => {
  const [open, setOpen] = useState(false)
  const { text: query, q, setText: setQuery } = useDebouncedQuery(FIND_DEBOUNCE_MS)
  const found = useFindInChat(botId, open ? q : '')
  const [index, setIndex] = useState(0)
  const [current, setCurrent] = useState<FindHit>()
  const latest = useRef(0)
  const loadOlder = useLoadOlder()
  const engine = useChatRunEngine()

  const land = useCallback(
    async (list: BotContract.TranscriptMatch[], at: number, ticket: number) => {
      const match = list[at]
      if (!match) return
      const hit = await reveal(engine, botId, match, list, at, loadOlder)
      if (ticket !== latest.current) return
      if (hit === FAIL) showToast({ message: TRY_LATER })
      else setCurrent(hit)
    },
    [engine, botId, loadOlder],
  )

  useEffect(() => {
    latest.current++
  }, [q])

  const matches = found.data?.items ?? NO_MATCHES
  const [seen, setSeen] = useState(found.data)
  if (found.data !== seen) {
    setSeen(found.data)
    setIndex(0)
    setCurrent(undefined)
  }
  useEffect(() => {
    if (found.data) void land(found.data.items, 0, ++latest.current)
  }, [found.data, land])

  const failed = found.isError
  useEffect(() => {
    if (failed) showToast({ message: TRY_LATER })
  }, [failed])

  const shown = query.trim() ? matches : NO_MATCHES

  const step = (to: FindStep) => {
    const next = stepMatch(index, shown.length, to)
    setIndex(next)
    void land(shown, next, ++latest.current)
  }

  const close = () => {
    latest.current++
    setOpen(false)
    setQuery('')
    setCurrent(undefined)
  }

  return {
    open,
    show: () => setOpen(true),
    close,
    query,
    setQuery,
    label: matchLabel(index, shown.length),
    step,
    currentId: current?.id,
    highlight: { query: open ? query : '', currentId: current?.id, currentHit: current?.hit },
  }
}

export const useChatLimit = (items: readonly ChatItem[]) => {
  const account = useChatAccount(true).data
  const last = items.at(-1)
  const refused = last?.type === 'error' && isUsageExhausted(last.code)
  const spent = !!account?.credits && account.credits.used >= account.credits.total
  const out = refused || spent
  const banner = out
    ? creditBanner({ plan: account?.plan, refillAt: account?.creditsRefillAt ? new Date(account.creditsRefillAt) : null, paymentsEnabled: paymentsOpen(account) })
    : null
  return { out, banner }
}

export const useUnseen = (items: readonly ChatItem[], atBottom: boolean) => {
  const newest = items[items.length - 1]?.id
  const [seenId, setSeenId] = useState(newest)
  if (atBottom && seenId !== newest) setSeenId(newest)
  return atBottom ? 0 : unseenBotMessages(items, seenId)
}

export const useBotHeaderMenu = ({ botId, name, kind, onFind }: HeaderMenuTarget) => {
  const leave = useLeaveChat()
  const clear = useClearChat()
  const remove = useRemoveBot()
  const engine = useChatRunEngine()
  const failed = () => showToast({ message: TRY_LATER })
  if (!botId || !kind || !name) return undefined
  const actions: Record<HeaderMenuId, () => void> = {
    profile: () => router.push(botProfilePath(botId as BotId)),
    find: () => onFind?.(),
    clear: () =>
      askConfirm({
        ...clearChatConfirm(),
        danger: true,
        onConfirm: () => clear.mutate(botId, { onSuccess: () => engine.clearLocal(botId), onError: failed }),
      }),
    delete: () =>
      askConfirm({
        ...deleteBotConfirm(name),
        danger: true,
        onConfirm: () =>
          remove.mutate(botId, {
            onSuccess: () => {
              engine.removeLocal(botId)
              leave()
            },
            onError: failed,
          }),
      }),
  }
  return botHeaderMenu(kind).map((item) => ({ key: item.id, label: item.label, destructive: item.destructive, systemImage: item.systemImage, icon: item.icon, onPress: actions[item.id] }))
}

export const useChatLeading = (): ChatLeading => {
  const redirected = !!useLocalSearchParams<InstantParams>().instant
  const consented = useConsents().data?.referenceData === true
  return redirected && consented ? 'botHome' : 'back'
}

export const useKnownBotId = (address: string): BotId | null => {
  const bots = useBots().data
  if (address !== PUSH_ADDRESS) return address as BotId
  return (bots?.find((b) => b.kind === PUSH_ADDRESS)?.id as BotId | undefined) ?? null
}

export const useOpenChat = (address: string): OpenChatState => {
  const known = useKnownBotId(address)
  const [id, setId] = useState<BotId | null>(known)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const engine = useChatRunEngine()
  useEffect(() => {
    if (!address) return
    let live = true
    void openBot(engine, address).then(
      (resolved) => {
        if (!live) return
        setId(resolved as BotId)
        setReady(true)
      },
      () => {
        if (live) setFailed(true)
      },
    )
    return () => {
      live = false
    }
  }, [engine, address])
  return { id, ready, failed }
}

export const useThreadRows = (input: ThreadRowsInput) => {
  const greet = !input.empty && !hasOlder(input.id) && !!input.kind && BOT_GREETS[input.kind]
  const rows: ThreadRow[] = [...greetingRows({ greet, name: input.name, postingTitle: input.postingTitle }), ...threadRows(input.items, input.working)]
  return { rows, lastId: lastRowId(rows) }
}

export const useQuickStartChip = (id: string) => {
  const engine = useChatRunEngine()
  return (key: string) => {
    const run = instantRun(key)
    if (run) engine.send(id, run.message, undefined, run.intent)
    else router.push(quickStartPath(key))
  }
}

export const useChatRoutes = (id: BotId) => {
  const purchase = usePersonalPurchase()
  return {
    onUsage: (action: CreditAction) => (action === 'plan' ? router.push(accountPath('plan')) : purchase.buyCredits()),
    onReadOff: (action: ReadOffAction) => router.push(action === 'attach' ? materialPickerPath(id) : ROUTES.settings),
  }
}

export const useFocusLater = (focus: () => void) => () => setTimeout(focus, SAY_FOCUS_DELAY_MS)

export const usePaidAction = () => {
  const account = useChatAccount(true).data
  const purchase = usePersonalPurchase()
  const open = paymentsOpen(account)
  const pay = (buy: () => void) => () => {
    const gate = paymentGate(purchase.pending, open)
    if (gate === 'buy') buy()
    if (gate === 'closed') Alert.alert(PAYMENTS_CLOSED_MESSAGE)
  }
  return { account, purchase, pay }
}

export const useMaterialPicker = (bot: string | string[] | undefined, labels: MaterialSectionLabels, onClose: () => void) => {
  const [target] = useState(() => materialPickerTarget(bot))
  const [pasting, setPasting] = useState(false)
  const [text, setText] = useState('')
  const [picks, setPicks] = useState<string[]>([])
  const docs = useChatDocs()
  const bookmarks = useBookmarkList(true)
  const attachFile = useAttachFile()
  const sections = materialSections(labels, new Date(), docs.data, bookmarks.data?.data)
  const done = (value: string) => {
    appendDraftText(target, value)
    onClose()
  }
  const add = () => done(pickedTitles(sections, picks))
  const submit = () => text.trim() && done(text.trim())
  const pickFile = async () => {
    if (await attachFile(target)) onClose()
  }
  return {
    pasting,
    paste: () => setPasting(true),
    text,
    setText,
    sections,
    isPicked: (id: string) => picks.includes(id),
    toggle: (id: string) => setPicks((cur) => toggleId(cur, id)),
    submit,
    pickFile: () => void pickFile().catch(() => undefined),
    action: { label: pasting ? MATERIAL_PICKER_COPY.insert : addLabel(picks.length), disabled: pasting ? !text.trim() : !picks.length, onPress: pasting ? submit : add },
  }
}
