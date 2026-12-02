import type { LinkKind } from '@push/api-client'
import { router, useNavigation, type Href } from 'expo-router'
import { useState } from 'react'
import { Alert, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { type Attachment, type Bot } from '@/features/bots'
import { attach, fullLinkUrl, kindOf } from '@/features/chat'
import { useAddLink, useImportMenu, useImportRequest, usePickResume, useUpload } from '@/features/my'
import { type MenuAction } from '@/shared/components'
import { showToast } from '@/shared/stores/toast-store'
import { openUrl } from '@/shared/infrastructure'
import { botChatPath, botPickPath, ROUTES } from '@/shared/navigation/routes'
import { useDeleteMaterial, useRefreshMaterials, useRestoreMaterial } from './api/hooks'
import { ADD_LABEL, CANCEL_LABEL, CITED, DELETE_CONFIRM, LIST_SIZE, MODAL_DISMISS_DEPTH, RESTORE_FAILED, SEARCH_DOCK, UNDO_LABEL, ACTION_ICON, ACTION_SYMBOL } from './constants'
import type { AddAction, Material, NavState, SendContext } from './types'
import { isCitedError } from './utils/delete-error'
import { toAttachment } from './utils/material-row'
import { deleteCopy, inMaterialsModal, isWebUrl, listSizeOf, materialTarget, sendContextOf } from './utils/material-view'

export const useListSize = () => {
  const size = listSizeOf(useWindowDimensions().fontScale)
  return { large: size === 'large', ...LIST_SIZE[size] }
}

export const useSearchRoom = () => {
  const { field } = useListSize()
  const bottom = useSafeAreaInsets().bottom
  return { list: SEARCH_DOCK.fade + field.height + SEARCH_DOCK.gapBelow + bottom, toast: field.height + SEARCH_DOCK.gapBelow + SEARCH_DOCK.gapBelow }
}

export const useInMaterialsModal = () => inMaterialsModal(useNavigation().getState() as NavState)

const sendMaterial = (context: SendContext, m: Material) => {
  if (context.from === 'home') return router.push(botPickPath(m))
  attach(context.botId, toAttachment(m))
  router.dismissTo(botChatPath(context.botId))
}

const openBotChat = (bot: Bot) => {
  router.dismissTo(ROUTES.botHome)
  router.push(botChatPath(bot.kind === 'push' ? 'push' : bot.id))
}

const sendToBot = (bot: Bot, attachment: Attachment) => {
  attach(bot.id, attachment)
  openBotChat(bot)
}

export const useSendMaterial = () => ({ sendMaterial, sendToBot })

export const useSendFromDetail = (forBot: string | undefined) => (m: Material) => {
  const context = sendContextOf(forBot)
  if (context.from === 'home') router.back()
  sendMaterial(context, m)
}

export const useConfirmDeleteMaterial = (toastBottom: number) => {
  const remove = useDeleteMaterial()
  const restore = useRestoreMaterial()
  return (m: Material) => {
    const copy = deleteCopy(m)
    const run = () =>
      remove(m.kind, m.id).then(
        () =>
          showToast({
            message: copy.done,
            bottom: toastBottom,
            action: {
              label: UNDO_LABEL,
              onPress: () => void restore(m.kind, m.id).catch(() => showToast({ message: RESTORE_FAILED, alert: true, bottom: toastBottom })),
            },
          }),
        (error: unknown) => showToast({ message: isCitedError(error) ? CITED : copy.failed, alert: true, bottom: toastBottom }),
      )
    Alert.alert(copy.title, copy.body, [
      { text: CANCEL_LABEL, style: 'cancel' },
      { text: DELETE_CONFIRM, style: 'destructive', onPress: () => void run() },
    ])
  }
}

export const useOpenMaterial = () => {
  const inModal = useInMaterialsModal()
  return (m: Material) => {
    const target = materialTarget(m)
    if (target.kind === 'url') return void openUrl(target.url)
    router.dismiss(inModal ? MODAL_DISMISS_DEPTH.modal : MODAL_DISMISS_DEPTH.page)
    router.push(target.path as Href)
  }
}

export const useMaterialAdd = () => {
  const refresh = useRefreshMaterials()
  const { start } = useUpload(refresh)
  const pickResume = usePickResume()
  const showImportMenu = useImportMenu()
  const runAdd = (action: AddAction) => {
    if (action === 'link') return router.push(ROUTES.materialLinkAdd)
    if (action === 'upload') return showImportMenu()
    router.back()
    router.push(ROUTES.jobs)
  }
  useImportRequest(() => void pickResume().then((file) => file && start(file)))
  const menu: MenuAction[] = [
    { key: 'link', label: ADD_LABEL.link, systemImage: ACTION_SYMBOL.link, icon: ACTION_ICON.link, onPress: () => runAdd('link') },
    { key: 'upload', label: ADD_LABEL.upload, systemImage: ACTION_SYMBOL.upload, icon: ACTION_ICON.upload, onPress: () => runAdd('upload') },
  ]
  return { menu, run: runAdd }
}

export const useLinkDraft = () => {
  const refresh = useRefreshMaterials()
  const [url, setUrl] = useState('')
  const [picked, setPicked] = useState<LinkKind | null>(null)
  const kind = picked ?? (url.trim() ? kindOf(url) : null)
  const full = fullLinkUrl(url, picked)
  const add = useAddLink(() => {
    refresh()
    router.back()
  })
  return {
    url,
    setUrl,
    kind,
    pick: setPicked,
    submit: () => add.mutate({ url: full, kind: kind ?? undefined, aiRead: true }),
    disabled: !isWebUrl(full) || add.isPending,
    pending: add.isPending,
  }
}

export const useOpenBotChat = () => openBotChat
