import { router, useIsFocused } from 'expo-router'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Alert, Animated, PanResponder } from 'react-native'
import type { Career, CompanyVerification, Offer, Settings } from '@push/api-client'
import { viewerBox } from '@push/shared'
import { useSessionUserId } from '@/features/auth'
import { TOAST_ABOVE } from '@/shared/components'
import { alertFailure, askConfirm } from '@/shared/dialogs/alert'
import { showToast, useToastLive } from '@/shared/stores/toast-store'
import { showChoiceModal } from '@/shared/navigation'
import { devOverrides, pickDocument, pickImage } from '@/shared/infrastructure'
import { displayName } from '@/shared/utils'
import { useFlowState } from '@/shared/hooks/use-flow-state'
import { LOCALE, rememberLocale, switchLocale } from '@/shared/i18n'
import { useSetThemeChoice, useThemePreference, type ThemeChoice } from '@/theme'
import {
  useSourceFileActions,
  useUploadSourceFile,
  useAddLinkMutation,
  useClearMemoriesMutation,
  useCompanyBadgeMutation,
  useCompanyVerification,
  useConvertDocumentMutation,
  useOfferActions,
  useOfferDecisionMutations,
  useRemoveCompanyVerificationMutation,
  useRemoveMemoryMutation,
  useSaveProfileMutation,
  useSetBaseProfileMutation,
  useSettingsQuery,
  useUnblockMutation,
  useUpdateMemoryMutation,
  useUpdateSettingsMutation,
  useOfferMessages,
  useSendCompanyCode,
  useUploadAvatar,
  useVerifyCompanyMail,
  useArchiveDocument,
  useDocument,
  useDocumentVersions,
  useDuplicateDocument,
  useIngestState,
  useMyApplications,
} from './api'
import {
  ACCEPT_FAILED,
  ALERT_RETRY_BODY,
  ALERT_RETRY_TRY_BODY,
  COMPANY_BADGE_FAILED,
  COMPANY_REMOVED,
  CONVERT_FAILED,
  DECLINE_FAILED,
  DELETE_DOC_COPY,
  DELETE_FAILED_BODY,
  DOC_COPY_COPY,
  SET_BASE_COPY,
  DELETE_REFERENCED,
  FILE_MENU_COPY,
  IMPORT_MENU_COPY,
  LINK_ADD_FAILED,
  LINK_ADD_FAILED_BODY,
  MAX_BYTES,
  MEMORY_REMOVE_FAILED,
  MEMORY_UPDATE_FAILED,
  OFFER_FAILED,
  RESTORE_FAILED,
  RESUME_DOCUMENT_OPTIONS,
  RETRY_LABEL,
  SAVE_FAILED,
  SAVE_FAILED_BODY,
  SET_BASE_FAILED,
  SETTINGS_FAILED,
  SETTINGS_PICKS,
  SHEET_SWAP_MS,
  SIZE_LIMIT,
  UNDO_MS,
  DELETE_FLOW_KEY,
  UPDATE_FAILED,
  UPLOAD_CEILING,
  UPLOAD_EASE,
  UPLOAD_FAILED,
  UPLOAD_FAILED_BODY,
  UPLOAD_START,
  UPLOAD_TICK_MS,
  AVATAR_IMAGE_OPTIONS,
  AVATAR_UPLOAD_FAILED,
  COMPANY_DONE,
  COMPANY_REMOVE_BODY,
  COMPANY_REMOVE_CONFIRM,
  COMPANY_REMOVE_TITLE,
  LOGOUT_CONFIRM,
  WITHDRAW_BODY,
  WITHDRAW_CONFIRM,
  WITHDRAW_FAILED,
  WITHDRAW_REAUTH,
  MY_ROUTES,
  careerDeleteCopy,
  LOCALE_RESTART,
  LOCALE_SWITCH_FAILED,
} from './constants'
import { postingPath, profilePath, ROUTES } from '@/shared/navigation/routes'
import { useDocDelete, useDocImport, usePendingDelete } from './stores'
import type {
  AccountAuth,
  AvatarPhoto,
  CareerDraft,
  DeletableDoc,
  DeleteFlow,
  DocRef,
  FailedSend,
  OfferBox,
  PendingCareerDelete,
  PickedFile,
  ProfileSection,
  SettingsPickKind,
  SourceFileActions,
  UploadProgress,
  UploadRun,
} from './types'
import {
  addSkill,
  careerDeleteBody,
  careerDraftKey,
  companyFailureLine,
  companyVerificationState,
  composerClosed,
  counterpart,
  deleteConfirm,
  deleteDocCopy,
  docRenamePath,
  dropIndex,
  editProfilePath,
  emptyCareerDraft,
  failedSend,
  hubProfile,
  indexAfterMove,
  moveItem,
  moveSkillEarlier,
  needsReauth,
  offerMenuSections,
  offerViewerId,
  pushCardLines,
  pushDocMenu,
  pushDocRenamePath,
  referencedByEvidence,
  applyPick,
  settingsPickSource,
  skillHits,
  threadItems,
  toCareer,
  toCareerDraft,
} from './utils'

const alertRetry = (title: string, body = ALERT_RETRY_BODY) => () => Alert.alert(title, body)

export const useIsCompanyVerified = () => companyVerificationState(useCompanyVerification().data) === 'VERIFIED'

const useSheetHandoff = <T,>(request: T | null | false, clear: () => void, fire: (request: T) => void, ms: number) => {
  const focused = useIsFocused()
  const onClear = useEffectEvent(clear)
  const onFire = useEffectEvent(fire)
  useEffect(() => {
    if (!focused || !request) return
    const timer = setTimeout(() => {
      onClear()
      onFire(request)
    }, ms)
    return () => {
      clearTimeout(timer)
      onClear()
    }
  }, [focused, request, ms])
}

const newDeleteFlow = (): DeleteFlow => ({ push: [], committed: [], failed: { ids: [] }, jobs: {}, timer: null })

const unhide = (id: string) => usePendingDelete.setState((s) => ({ hidden: s.hidden.filter((h) => h !== id) }))

const deleteFlow = (flow: DeleteFlow) => {
  const forgetPush = (id: string) => {
    flow.push = flow.push.filter((p) => p !== id)
  }

  const showFailed = (files: SourceFileActions) => {
    const { failed, timer } = flow
    if (!failed.ids.length || timer) return
    flow.failed = { ids: [] }
    alertFailure(DELETE_DOC_COPY.failed, DELETE_FAILED_BODY, {
      label: RETRY_LABEL,
      onPress: () => failed.ids.forEach((id) => removeDoc(files, id, failed.bottom)),
    })
  }

  const removeDoc = (files: SourceFileActions, id: string, bottom?: number) => {
    const job = files
      .remove(id, flow.push.includes(id))
      .then(() => {
        forgetPush(id)
        return true
      })
      .catch((error: unknown) => {
        if (referencedByEvidence(error)) showToast({ message: DELETE_REFERENCED, alert: true, bottom })
        else {
          flow.failed = { ids: [...flow.failed.ids, id], bottom }
          showFailed(files)
        }
        return false
      })
      .finally(() => unhide(id))
    flow.jobs = { ...flow.jobs, [id]: job }
  }

  const restoreArchived = (files: SourceFileActions, id: string) => {
    const job = flow.jobs[id]
    if (!job) return
    flow.jobs = Object.fromEntries(Object.entries(flow.jobs).filter(([key]) => key !== id))
    void job.then((archived) => {
      if (!archived) return
      return files.restore(id).catch(() => showToast({ message: RESTORE_FAILED, alert: true }))
    })
  }

  const commitDelete = (files: SourceFileActions, id: string) => {
    flow.committed = [...flow.committed, id]
    removeDoc(files, id, flow.bottom)
    queueMicrotask(() => showFailed(files))
  }

  const cancelUndo = () => {
    if (flow.timer) clearTimeout(flow.timer.handle)
    flow.timer = null
  }

  const flushUndo = (files: SourceFileActions) => {
    const last = flow.timer
    cancelUndo()
    if (last) commitDelete(files, last.id)
  }

  const startUndo = (files: SourceFileActions, id: string) => {
    flushUndo(files)
    flow.timer = { id, handle: setTimeout(() => flushUndo(files), UNDO_MS) }
  }

  const deleteWithUndo = (files: SourceFileActions, doc: DeletableDoc, bottom?: number) => {
    const copy = deleteDocCopy(doc.fileName)
    if (doc.aiMade) flow.push = [...flow.push, doc.id]
    startUndo(files, doc.id)
    flow.committed = flow.committed.filter((c) => c !== doc.id)
    flow.bottom = bottom
    usePendingDelete.setState((s) => ({ hidden: [...s.hidden, doc.id] }))
    showToast({
      bottom,
      message: copy.toast,
      action: {
        label: copy.undo,
        onPress: () => {
          cancelUndo()
          unhide(doc.id)
          if (flow.committed.includes(doc.id)) {
            if (doc.aiMade) restoreArchived(files, doc.id)
          } else forgetPush(doc.id)
          showFailed(files)
        },
      },
    })
  }

    return deleteWithUndo
}

export const useDeleteWithUndo = () => {
  const files = useSourceFileActions()
  const deleteWithUndo = deleteFlow(useFlowState(DELETE_FLOW_KEY, newDeleteFlow))
  return (doc: DeletableDoc, bottom?: number) => deleteWithUndo(files, doc, bottom)
}

export const useImportRequest = (onPick: () => void) =>
  useSheetHandoff(useDocImport((st) => st.requested), () => useDocImport.setState({ requested: false }), onPick, SHEET_SWAP_MS)

export const useUndoRemove = (onStart?: () => void) => {
  const remove = useDeleteWithUndo()
  const hidden = usePendingDelete((st) => st.hidden)
  const confirm = (doc: DocRef) => {
    remove(doc, TOAST_ABOVE.tabs)
    onStart?.()
  }
  useSheetHandoff(useDocDelete((st) => st.doc), () => useDocDelete.setState({ doc: null }), confirm, 0)
  return hidden
}

const pickResume = async (): Promise<PickedFile | null> => {
  const res = await pickDocument(RESUME_DOCUMENT_OPTIONS)
  const file = res.canceled ? null : res.assets[0]
  if (!file) return null
  if ((file.size ?? 0) > MAX_BYTES) {
    alertFailure(SIZE_LIMIT.title, SIZE_LIMIT.body)
    return null
  }
  return file
}

export const useFileMenu = (file: DocRef | undefined) => () => {
  if (!file) return
  showChoiceModal({
    title: displayName(file.fileName),
    items: [
      { label: FILE_MENU_COPY.rename, onPress: () => router.push(docRenamePath(file.id)) },
      {
        label: FILE_MENU_COPY.remove,
        destructive: true,
        onPress: () => askConfirm(deleteConfirm(file, () => useDocDelete.setState({ doc: file }))),
      },
    ],
  })
}

const showImportMenu = () =>
  showChoiceModal({
    title: IMPORT_MENU_COPY.title,
    items: [
      { label: IMPORT_MENU_COPY.file, chevron: true, onPress: () => useDocImport.setState({ requested: true }) },
      { label: IMPORT_MENU_COPY.bot, chevron: true, onPress: () => router.push(ROUTES.materialCreatePick) },
    ],
  })

export const useViewerBox = (offer: Offer | undefined, hint: OfferBox): OfferBox => {
  const viewerId = useSessionUserId() ?? undefined
  return offer ? viewerBox(offer, viewerId, hint) : hint
}

export const useOfferMenu = (offer: Offer | undefined, box: OfferBox) => {
  const actions = useOfferActions(offer?.id)
  if (!offer) return null
  return offerMenuSections(offer, box, {
    ...actions,
    back: router.back,
    toast: showToast,
    profile: (userId) => router.push(profilePath(userId)),
    confirm: askConfirm,
  })
}

export const useConvertDocument = (onDone: (documentId: string, jobId?: string) => void) =>
  useConvertDocumentMutation(onDone, alertRetry(CONVERT_FAILED))

export const useSetBaseProfile = (onDone: () => void) => useSetBaseProfileMutation(onDone, alertRetry(SET_BASE_FAILED))

export const useSettings = () => useSettingsQuery(alertRetry(SETTINGS_FAILED, ALERT_RETRY_TRY_BODY))

export const useUnblock = () => useUnblockMutation(() => showToast({ message: OFFER_FAILED, tone: 'error' }))

export const useUpdateSettings = () => useUpdateSettingsMutation(alertRetry(UPDATE_FAILED))

export const useUpdateMemory = () => useUpdateMemoryMutation(alertRetry(MEMORY_UPDATE_FAILED))

export const useRemoveMemory = () => useRemoveMemoryMutation(alertRetry(MEMORY_REMOVE_FAILED))

export const useClearMemories = () => useClearMemoriesMutation(alertRetry(MEMORY_REMOVE_FAILED))

export const useAddLink = (onAdded: () => void) => useAddLinkMutation(onAdded, alertRetry(LINK_ADD_FAILED, LINK_ADD_FAILED_BODY))

export const useSaveProfile = () => useSaveProfileMutation({ onSuccess: () => router.back(), onError: alertRetry(SAVE_FAILED, SAVE_FAILED_BODY) })

export const useOfferDecision = (id: string, reply: string, onAccepted: () => void) =>
  useOfferDecisionMutations(id, reply, {
    accepted: onAccepted,
    acceptFailed: alertRetry(ACCEPT_FAILED, ALERT_RETRY_TRY_BODY),
    declineFailed: alertRetry(DECLINE_FAILED, ALERT_RETRY_TRY_BODY),
  })

export const useRemoveCompanyVerification = () =>
  useRemoveCompanyVerificationMutation({ onSuccess: () => showToast({ message: COMPANY_REMOVED, tone: 'success' }) })

export const useCompanyBadge = () => useCompanyBadgeMutation({ onError: () => showToast({ message: COMPANY_BADGE_FAILED, tone: 'error' }) })

const nextProgress = (progress: number) => devOverrides().uploadHeldAt() ?? progress + (UPLOAD_CEILING - progress) * UPLOAD_EASE

export const useUpload = (onDone?: () => void) => {
  const uploadFile = useUploadSourceFile()
  const [upload, setUpload] = useState<UploadProgress | null>(null)
  const current = useRef<UploadRun | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => () => clearInterval(timer.current ?? undefined), [])

  const finish = (run: UploadRun) => {
    if (current.current !== run) return
    clearInterval(timer.current ?? undefined)
    setUpload(null)
  }
  const start = async (file: PickedFile) => {
    clearInterval(timer.current ?? undefined)
    const run = { cancelled: false }
    current.current = run
    setUpload({ name: file.name, size: file.size ?? 0, progress: UPLOAD_START })
    timer.current = setInterval(() => setUpload((u) => u && { ...u, progress: nextProgress(u.progress) }), UPLOAD_TICK_MS)
    try {
      if (await uploadFile.mutateAsync({ file, isCancelled: () => run.cancelled })) onDone?.()
    } catch {
      if (!run.cancelled) Alert.alert(UPLOAD_FAILED, UPLOAD_FAILED_BODY)
    } finally {
      finish(run)
    }
  }
  const cancel = () => {
    if (current.current) current.current.cancelled = true
    clearInterval(timer.current ?? undefined)
    setUpload(null)
  }
  return { upload, start, cancel }
}

export const useAvatarPhoto = () => {
  const upload = useUploadAvatar()
  const [photo, setPhoto] = useState<AvatarPhoto | null>(null)
  const pick = async () => {
    const before = photo
    try {
      const res = await pickImage(AVATAR_IMAGE_OPTIONS)
      if (res.canceled) return
      const a = res.assets[0]
      if (!a) return
      setPhoto({ uri: a.uri })
      const { key } = await upload.mutateAsync(a)
      setPhoto({ uri: a.uri, key })
    } catch {
      setPhoto(before)
      Alert.alert(AVATAR_UPLOAD_FAILED.title, AVATAR_UPLOAD_FAILED.body)
    }
  }
  return { photo, uploading: !!photo && !photo.key, pick }
}

export const useCareerEditor = (careers: Career[], gap: number) => {
  const seq = useRef(careers.length)
  const nextKey = () => careerDraftKey(++seq.current)
  const [items, setItems] = useState<CareerDraft[]>(() => careers.map((c, i) => toCareerDraft(c, careerDraftKey(i))))
  const [open, setOpen] = useState<number | null>(careers.length ? 0 : null)
  const [tried, setTried] = useState(false)
  const [pending, setPending] = useState<PendingCareerDelete | null>(null)
  const [heights, setHeights] = useState<Record<string, number>>({})
  const dragY = useState(() => new Animated.Value(0))[0]
  const [dragging, setDragging] = useState<number | null>(null)
  const gone = !useToastLive(pending?.toast ?? null) ? pending?.key : undefined
  const parsed = items.map(toCareer)
  const kept = parsed.filter((_, i) => items[i]!.key !== pending?.key)

  const removeAt = (item: CareerDraft) => {
    const toast = showToast({
      message: careerDeleteCopy.toast,
      action: { label: careerDeleteCopy.undo, onPress: () => setPending(null) },
    })
    setPending({ key: item.key, toast })
    if (pending) setItems((xs) => xs.filter((x) => x.key !== pending.key))
  }
  const askRemove = (item: CareerDraft) =>
    askConfirm({
      title: careerDeleteCopy.title,
      body: careerDeleteBody(item),
      confirm: careerDeleteCopy.confirm,
      danger: true,
      onConfirm: () => removeAt(item),
    })
  const set = (i: number, patch: Partial<CareerDraft>) => setItems((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const add = () => {
    setItems((xs) => [...xs, emptyCareerDraft(nextKey())])
    setOpen(items.length)
  }
  const move = (from: number, to: number) => {
    if (from === to || to < 0 || to >= items.length) return
    setItems((xs) => moveItem(xs, from, to))
    setOpen((o) => indexAfterMove(o, from, to))
  }
  const toggle = (i: number) => setOpen(open === i ? null : i)
  const save = (onValid: (careers: Career[]) => void) => (kept.every(Boolean) ? onValid(kept as Career[]) : setTried(true))
  const measure = (key: string, h: number) => setHeights((hs) => (hs[key] === h ? hs : { ...hs, [key]: h }))
  const endDrag = () => {
    dragY.setValue(0)
    setDragging(null)
  }
  const grip = (i: number) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        dragY.setValue(0)
        setDragging(i)
      },
      onPanResponderMove: (_, g) => dragY.setValue(g.dy),
      onPanResponderRelease: (_, g) => {
        const room = items.map((x) => (x.key === gone ? -gap : (heights[x.key] ?? 0)))
        move(i, dropIndex(room, i, g.dy, gap))
        endDrag()
      },
      onPanResponderTerminate: endDrag,
    }).panHandlers
  return { items, parsed, gone, open, toggle, tried, set, add, move, askRemove, save, measure, grip, dragging, dragY }
}

export const useSkillsEditor = (initial: string[]) => {
  const [skills, setSkills] = useState(initial)
  const [q, setQ] = useState('')
  const add = (s: string) => {
    setSkills((xs) => addSkill(xs, s))
    setQ('')
  }
  const remove = (s: string) => setSkills((xs) => xs.filter((x) => x !== s))
  const moveEarlier = (i: number) => setSkills((xs) => moveSkillEarlier(xs, i))
  return { skills, q, setQ, hits: skillHits(skills, q), add, remove, moveEarlier }
}

export const useAccountActions = (auth: AccountAuth) => {
  const logout = () =>
    Alert.alert(LOGOUT_CONFIRM.title, undefined, [
      { text: LOGOUT_CONFIRM.cancel, style: 'cancel' },
      { text: LOGOUT_CONFIRM.confirm, style: 'destructive', onPress: () => void auth.signOut() },
    ])
  const withdrawFailed = (error: unknown) =>
    needsReauth(error)
      ? Alert.alert(WITHDRAW_REAUTH.title, WITHDRAW_REAUTH.body, [{ text: WITHDRAW_REAUTH.action, onPress: () => void auth.signOut() }])
      : Alert.alert(WITHDRAW_FAILED.title, WITHDRAW_FAILED.body)
  const withdraw = () =>
    Alert.alert(WITHDRAW_CONFIRM.title, WITHDRAW_BODY, [
      { text: WITHDRAW_CONFIRM.cancel, style: 'cancel' },
      { text: WITHDRAW_CONFIRM.confirm, style: 'destructive', onPress: () => void auth.deleteAccount().catch(withdrawFailed) },
    ])
  return { logout, withdraw }
}

export const useCompanyVerifyForm = (fallbackLine: (error: unknown) => string | null) => {
  const send = useSendCompanyCode()
  const verify = useVerifyCompanyMail()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const typed = email.trim().toLowerCase()
  const fail = (e: unknown) => setError(companyFailureLine(e) ?? fallbackLine(e))
  const sendCode = () =>
    send.mutate(typed, {
      onSuccess: () => {
        setSentTo(typed)
        setError(null)
      },
      onError: fail,
    })
  const confirm = () =>
    sentTo &&
    verify.mutate(
      { email: sentTo, code },
      {
        onSuccess: () => {
          setEmail('')
          setCode('')
          setSentTo(null)
          setError(null)
          showToast({ message: COMPANY_DONE, tone: 'success' })
        },
        onError: fail,
      },
    )
  const onEmail = (next: string) => {
    setEmail(next)
    setSentTo(null)
  }
  return { email, onEmail, code, setCode, sentTo, error, busy: send.isPending || verify.isPending, send: sendCode, confirm }
}

export const useCompanyRemove = () => {
  const remove = useRemoveCompanyVerification()
  const ask = () =>
    askConfirm({
      title: COMPANY_REMOVE_TITLE,
      body: COMPANY_REMOVE_BODY,
      confirm: COMPANY_REMOVE_CONFIRM,
      danger: true,
      onConfirm: () => remove.mutate(),
    })
  return { pending: remove.isPending, ask }
}

export const useCompanyBadgeToggle = (v: CompanyVerification | null | undefined) => {
  const badge = useCompanyBadge()
  return { value: (badge.isPending ? badge.variables : v?.showBadge) ?? false, toggle: (on: boolean) => badge.mutate(on) }
}

export const useOfferThread = (id: string, offer: Offer | undefined, box: OfferBox) => {
  const [failed, setFailed] = useState<FailedSend[]>([])
  const { data, send } = useOfferMessages(id)
  const post = (body: string) =>
    send.mutate(body, { onError: (e) => setFailed((f) => [...f, failedSend(body, e, `${Date.now()}`)]) })
  const retry = (f: FailedSend) => {
    setFailed((xs) => xs.filter((x) => x.key !== f.key))
    post(f.body)
  }
  const pending = send.isPending ? (send.variables ?? '') : null
  return {
    meId: offer ? offerViewerId(offer, box) : '',
    who: offer ? counterpart(offer, box) : null,
    items: offer ? threadItems(offer, data?.data, { pending, failed }) : [],
    closed: composerClosed(failed, offer?.canSend),
    sending: send.isPending,
    post,
    retry,
  }
}

export const useLocaleSync = () => {
  const locale = useSettingsQuery().s?.locale
  useEffect(() => {
    rememberLocale(locale)
  }, [locale])
}

export const useSettingsPick = (kind: SettingsPickKind) => {
  const { s, set } = useSettings()
  const theme = useThemePreference((state) => state.choice)
  const setTheme = useSetThemeChoice()
  const saveLocale = useUpdateSettingsMutation(alertRetry(UPDATE_FAILED), (saved) => {
    if (!switchLocale(saved.locale)) alertFailure(LOCALE_SWITCH_FAILED.title, LOCALE_SWITCH_FAILED.body)
  })
  const pick = SETTINGS_PICKS[kind]
  const source = settingsPickSource(kind, {
    theme: { read: () => theme, write: (key) => void setTheme(key as ThemeChoice) },
    locale: { read: () => LOCALE, write: (key) => askConfirm({ ...LOCALE_RESTART, onConfirm: () => saveLocale.mutate({ locale: key as Settings['locale'] }) }) },
    settings: { read: (field) => s?.[field], write: (field, key) => set({ [field]: key } as Partial<Settings>) },
  })
  const current = pick ? source.read() : undefined
  return { pick, ready: !!s, current, apply: (key: string) => applyPick(source, key) }
}

export const usePushDoc = (id: string, jobId?: string) => {
  const doc = useDocument(id)
  const versions = useDocumentVersions(id)
  const making = useIngestState(jobId).reading
  const refetchVersions = versions.refetch
  useEffect(() => {
    if (!making) void refetchVersions()
  }, [making, refetchVersions])
  const apps = useMyApplications()
  const archive = useArchiveDocument(doc.data?.data)
  const duplicate = useDuplicateDocument()
  const [based, setBased] = useState(false)
  const setBase = useSetBaseProfile(() => setBased(true))
  const item = doc.data?.data
  const deleteCopy = deleteDocCopy(item?.title ?? '')
  const application = apps.data?.data.find((a) => a.id === item?.applicationId) ?? null
  const removeDoc = () => {
    if (archive.isPending) return
    archive.mutate(undefined, {
      onSuccess: () => {
        showToast({ message: deleteCopy.toast })
        router.back()
      },
      onError: () => alertFailure(deleteCopy.failed, DELETE_FAILED_BODY, { label: RETRY_LABEL, onPress: removeDoc }),
    })
  }
  const menu = pushDocMenu(
    { hasPosting: !!application },
    {
      posting: () => router.push(postingPath(application?.jobId ?? '')),
      rename: () => router.push(pushDocRenamePath(id)),
      duplicate: () => {
        if (duplicate.isPending) return
        duplicate.mutate(id, {
          onSuccess: () => showToast({ message: DOC_COPY_COPY.done }),
          onError: () => showToast({ message: DOC_COPY_COPY.failed, alert: true }),
        })
      },
      delete: () => askConfirm(deleteConfirm({ fileName: item?.title ?? '' }, removeDoc)),
    },
  )
  const confirmBase = () =>
    showChoiceModal({
      title: SET_BASE_COPY.action,
      message: SET_BASE_COPY.body,
      confirm: { label: SET_BASE_COPY.confirm, closeLabel: SET_BASE_COPY.close, onPress: () => setBase.mutate(id) },
    })
  const edit = (s: ProfileSection) => router.push(editProfilePath(s))
  const version = versions.data?.data[0]
  const profile = hubProfile(version?.content)
  return {
    doc,
    item,
    application,
    menu,
    making,
    based,
    basing: setBase.isPending,
    confirmBase,
    edit,
    editable: (s: ProfileSection) => (application ? () => edit(s) : undefined),
    lines: item ? pushCardLines(item, application) : null,
    profile,
    intro: profile.intro || (version?.blocks ?? []).map((b) => b.text).filter(Boolean).join('\n'),
  }
}

export const usePickResume = () => pickResume

export const useImportMenu = () => showImportMenu

export const useOpenCompanyVerify = () => () => {
  router.back()
  router.push(MY_ROUTES.settingsCompany)
}

export const useEditProfileSection = () => (section: ProfileSection) => router.push(editProfilePath(section))
