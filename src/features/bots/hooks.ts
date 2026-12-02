import { router } from 'expo-router'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Alert } from 'react-native'
import { isConsentRequired, useReferenceConsentGate } from '@/features/consent'
import { showToast } from '@/shared/stores/toast-store'
import { useDebouncedQuery } from '@/shared/hooks/use-debounced-query'
import { accountPath, botChatPath, botProfilePath, materialsPath } from '@/shared/navigation/routes'
import {
  useBot,
  useBots,
  useBotSearch,
  useCreateBot,
  useDeleteBot,
  useFindBotForPosting,
  useLinkCheck,
  useMarkBotRead,
  usePostingPick,
  usePostingSearch,
  useSetBotMuted,
} from './api/hooks'
import { botChatAtPath, botNewPath, CANCEL_LABEL, CLOSE_LABEL, CREATE_ERROR_BODY, CREATE_ERROR_TITLE, DELETE_BODY, DELETE_LABEL, LINK_FINDING_AFTER_MS, PROFILE_ROW_PATH, RETRY_LABEL, SEARCH_DEBOUNCE_MS } from './constants'
import type { Bot, BotHomeInput, BotId, BotProfile, CompanyBot, CreateBotFlowInput, CreateForm, HomeMenuKey, PostingPick, ProfileRow } from './types'
import {
  asLink,
  beginCreate,
  botErrorCopy,
  botErrorKind,
  failCreate,
  linkDue,
  linkFailed,
  linkResult,
  linkWaitUrl,
  markFinding,
  postingOf,
  postingSearchTerm,
  presetPosting,
  retryCreate,
  splitHome,
  submitCreate,
} from './utils'
import { deleteTitle } from './utils/profile-rows'

export const useBotErrorToast = () => (error: unknown) => showToast({ message: botErrorCopy(error).title, tone: 'error' })

export const useConfirmDeleteBot = () => (name: string, onDelete: () => void) =>
  Alert.alert(deleteTitle(name), DELETE_BODY, [
    { text: CANCEL_LABEL, style: 'cancel' },
    { text: DELETE_LABEL, style: 'destructive', onPress: onDelete },
  ])

export const useOpenBotChat = () => (bot: Bot) => router.push(botChatPath(bot.kind === 'push' ? 'push' : bot.id))

export const useOpenBotNew = () => {
  const gate = useReferenceConsentGate()
  return (postingId?: string) => gate(() => router.push(botNewPath(postingId)))
}

export const useOpenPostingBot = () => {
  const openNew = useOpenBotNew()
  const find = useFindBotForPosting()
  return (postingId: string) =>
    void find(postingId).then(
      (bot) => (bot ? router.push(botChatPath(bot.id)) : void openNew(postingId)),
      () => void openNew(postingId),
    )
}

export const usePostingRows = (form: CreateForm, debounced: string) => {
  const typed = postingSearchTerm(form.phase)
  const search = usePostingSearch(debounced && !asLink(debounced) ? debounced : '')
  const loading = typed !== '' && (typed !== debounced || search.isFetching)
  return { rows: search.rows, loading }
}

export const useLinkFlow = (form: CreateForm, setForm: (update: (form: CreateForm) => CreateForm) => void, debounced: string) => {
  const url = linkWaitUrl(form.phase)
  const { data, isError } = useLinkCheck(url)
  const checking = form.phase.kind === 'linkChecking'
  useEffect(() => {
    const due = asLink(debounced)
    if (due) setForm((current) => linkDue(current, due))
  }, [debounced, setForm])
  useEffect(() => {
    if (data) setForm((current) => linkResult(current, data))
    else if (isError) setForm(linkFailed)
  }, [data, isError, setForm])
  useEffect(() => {
    if (!checking) return
    const timer = setTimeout(() => setForm(markFinding), LINK_FINDING_AFTER_MS)
    return () => clearTimeout(timer)
  }, [checking, setForm])
}

export const usePostingPreset = (
  postingId: string | undefined,
  setForm: (update: (form: CreateForm) => CreateForm) => void,
  onOpenBot: (id: BotId) => void,
) => {
  const bots = useBots()
  const posting = usePostingPick(postingId)
  const done = useRef(false)
  const openBot = useEffectEvent(onOpenBot)
  const listSettled = !bots.isLoading
  const existing = bots.data?.find((bot): bot is CompanyBot => bot.kind === 'company' && bot.postingId === postingId)
  useEffect(() => {
    if (!postingId || done.current || !listSettled) return
    if (existing) {
      done.current = true
      openBot(existing.id)
      return
    }
    if (!posting.settled) return
    done.current = true
    const pick = posting.data
    if (pick) setForm((current) => presetPosting(current, pick))
  }, [postingId, listSettled, existing, posting.settled, posting.data, setForm])
}

export const useCreateBotFlow = ({
  setForm,
  onOpenBot,
  onConsentRequired,
}: CreateBotFlowInput) => {
  const { create } = useCreateBot()
  const limitFrom = useRef<PostingPick | null>(null)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  const run = async (base: CreateForm) => {
    const action = base.phase.kind === 'error' ? retryCreate(base) : submitCreate(base)
    if (action.action !== 'create') return
    setForm(beginCreate(base))
    try {
      const result = await create({ postingId: action.posting.postingId, color: action.color })
      if (alive.current) onOpenBot(result.bot.id)
    } catch (error) {
      if (!alive.current) return
      if (isConsentRequired(error)) {
        setForm(base)
        onConsentRequired(() => void run(base))
        return
      }
      if (botErrorKind(error) === 'limit') {
        limitFrom.current = postingOf(base.phase)
        setForm(failCreate(base, 'limit'))
        return
      }
      const next = failCreate(base, 'error')
      setForm(next)
      Alert.alert(CREATE_ERROR_TITLE, CREATE_ERROR_BODY, [
        { text: CLOSE_LABEL, style: 'cancel' },
        { text: RETRY_LABEL, onPress: () => void run(next) },
      ])
    }
  }
  return { run, limitFrom }
}

export const useHomeMenu = (onForget: (id: string) => void) => {
  const onError = useBotErrorToast()
  const remove = useDeleteBot({ onError })
  const markRead = useMarkBotRead()
  const setMuted = useSetBotMuted({ onError })
  const confirmDelete = useConfirmDeleteBot()
  const openChat = useOpenBotChat()
  const onMenu: Record<HomeMenuKey, (bot: Bot) => void> = {
    find: openChat,
    read: markRead,
    profile: (bot) => {
      if (bot.kind === 'company') router.push(botProfilePath(bot.id))
    },
    mute: (bot) => {
      if (bot.kind === 'company') setMuted(bot, !bot.muted)
    },
    delete: (bot) => {
      if (bot.kind !== 'company') return
      confirmDelete(bot.name, () => {
        void remove(bot)
          .then(() => onForget(bot.id))
          .catch(() => undefined)
      })
    },
  }
  return (key: HomeMenuKey, bot: Bot) => onMenu[key](bot)
}

export const useBotHome = ({ live, onForget }: BotHomeInput) => {
  const list = useBots({ live })
  const fallback = useBot('push')
  const run = useHomeMenu(onForget)
  const openChat = useOpenBotChat()
  const openNew = useOpenBotNew()
  const [searching, setSearching] = useState(false)
  const { text, q, setText } = useDebouncedQuery(SEARCH_DEBOUNCE_MS)
  const [scrolled, setScrolled] = useState(false)
  const found = useBotSearch(q)
  const bots = list.data
  const home = splitHome(bots ?? [])
  const fallbackPush = bots ? undefined : fallback.data
  const push = home.push ?? (fallbackPush?.kind === 'push' ? fallbackPush : undefined)
  const closeSearch = (open: boolean) => {
    setText('')
    setSearching(open)
  }
  return {
    list,
    bots,
    home,
    push,
    found,
    search: { searching, text, q, setText, closeSearch },
    scroll: { scrolled, setScrolled },
    run,
    openChat,
    openNew,
    openMessage: (id: BotId, messageId: string) => router.push(botChatAtPath(id, messageId)),
    openAccount: () => router.push(accountPath()),
    openMaterials: () => router.push(materialsPath()),
  }
}

export const useBotProfileOpen = (profile: BotProfile | undefined) => {
  const onError = useBotErrorToast()
  const setMuted = useSetBotMuted({ onError })
  const remove = useDeleteBot({ onError })
  const confirmDelete = useConfirmDeleteBot()
  const [deleting, setDeleting] = useState(false)
  const onDelete = async (bot: Bot) => {
    if (bot.kind !== 'company' || deleting) return
    setDeleting(true)
    try {
      await remove(bot)
      router.back()
    } catch {
      setDeleting(false)
    }
  }
  const open = (row: ProfileRow) => {
    if (!profile) return
    const { bot, posting } = profile
    if (row.id === 'delete') {
      if (bot.kind === 'company') confirmDelete(bot.name, () => void onDelete(bot))
      return
    }
    const href = PROFILE_ROW_PATH[row.id]?.({ id: bot.id, postingId: posting?.id ?? null, company: bot.kind === 'company' })
    if (href) router.push(href)
  }
  return { open, setMuted }
}
