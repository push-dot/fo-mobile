import type { PostCategory } from '@push/api-client'
import { router } from 'expo-router'
import { useRef, useState, type ComponentRef } from 'react'
import { Alert, Keyboard, type TextInput } from 'react-native'
import { useSessionUser } from '@/features/auth'
import { isCompanyViewer } from '@/features/hub'
import { useMyProfile } from '@/features/my'
import { TOAST_ABOVE } from '@/shared/components'
import { showToast } from '@/shared/stores/toast-store'
import { copyText, pickImage, shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { ROUTES } from '@/shared/navigation/routes'
import { useCommentThread, useCreateComment, useCreatePost, usePost, usePostFeed, useTogglePostSave } from './api/hooks'
import { COMMENT_FAILED, COMPOSE_ROUTE, COPY_LINK_LABEL, IMAGE_REJECTED, LINK_COPIED, MAX_IMAGES, POST_FAILED, POST_IMAGE_OPTIONS, POST_ROUTE, POSTS_TAB, SAVE_COPY, SAVED_BOX, SHARE_LABEL, SHARE_SYMBOL, ACTION_SYMBOL } from './constants'
import type { PostMenuGroup, ReplyTarget, SocialImage, ThreadedComment } from './types'
import { acceptedPostImages, toSocialImage } from './utils/post-image'
import { profileAuthor } from './utils/post-author'
import { saveMenuAction } from './utils/post-save'
import { postShareMessage, postUrl } from './utils/share-message'

export const useOpenPost = () => (id: string) => router.push({ pathname: POST_ROUTE, params: { id } })

export const useSocialFeed = () => {
  const [category, setCategory] = useState<PostCategory | null>(null)
  const feed = usePostFeed(category)
  const [refreshing, setRefreshing] = useState(false)
  const refresh = () => {
    setRefreshing(true)
    void feed.refetch().finally(() => setRefreshing(false))
  }
  return {
    category,
    setCategory,
    feed,
    refreshing,
    refresh,
    openSearch: () => router.push({ pathname: ROUTES.search, params: { tab: POSTS_TAB } }),
    openCompose: () => router.push(COMPOSE_ROUTE),
  }
}

const savedToast = (next: boolean, undo: () => void) =>
  showToast({
    message: next ? SAVE_COPY.saved : SAVE_COPY.unsaved,
    bottom: TOAST_ABOVE.cta,
    action: next ? { label: SAVE_COPY.view, onPress: () => router.push({ pathname: ROUTES.myPosts, params: { box: SAVED_BOX } }) } : { label: SAVE_COPY.undo, onPress: undo },
  })

export const usePostDetail = (id: string) => {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null)
  const [replyTo, setReplyTo] = useState<ReplyTarget | null>(null)
  const post = usePost(id)
  const save = useTogglePostSave(id, savedToast, () => showToast({ message: SAVE_COPY.failed, tone: 'error', bottom: TOAST_ABOVE.cta }))
  const comments = useCommentThread(id, !!post.data)
  const reply = (comment: ThreadedComment) => {
    setReplyTo({ id: comment.parentId ?? comment.id, name: comment.author.displayName })
    inputRef.current?.focus()
  }
  const menu: PostMenuGroup[] = [
    { key: 'save', actions: [saveMenuAction(!!post.data?.saved, () => save.mutate(!post.data?.saved))] },
    {
      key: 'send',
      actions: [
        { key: 'share', label: SHARE_LABEL, systemImage: SHARE_SYMBOL, onPress: () => void shareMessage({ message: postShareMessage(WEB_BASE_URL, id, post.data) }) },
        {
          key: 'copy',
          label: COPY_LINK_LABEL,
          systemImage: ACTION_SYMBOL.link,
          onPress: () =>
            void copyText(postUrl(WEB_BASE_URL, id)).then(
              () => showToast({ message: LINK_COPIED, bottom: TOAST_ABOVE.cta }),
              () => undefined,
            ),
        },
      ],
    },
  ]
  return { post: post.data, failed: post.isError, comments, inputRef, replyTo, reply, clearReply: () => setReplyTo(null), menu }
}

export const useCommentComposer = (postId: string, onClearReply: () => void) => {
  const [text, setText] = useState('')
  const send = useCreateComment(
    postId,
    () => {
      setText('')
      onClearReply()
    },
    () => Alert.alert(COMMENT_FAILED.title, COMMENT_FAILED.body),
  )
  const ok = text.trim().length > 0 && !send.isPending
  return { text, setText, sending: send.isPending, send: (parentId?: string) => ok && send.mutate({ text, parentId }) }
}

export const useComposePost = () => {
  const [category, setCategory] = useState<PostCategory | null>(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [images, setImages] = useState<SocialImage[]>([])
  const create = useCreatePost()
  const ready = !!category && title.trim().length > 0 && body.trim().length > 0 && !create.isPending

  const pick = async () => {
    Keyboard.dismiss()
    const res = await pickImage({ ...POST_IMAGE_OPTIONS, selectionLimit: MAX_IMAGES - images.length }).catch(() => undefined)
    if (!res || res.canceled) return
    const ok = acceptedPostImages(res.assets.map(toSocialImage))
    if (ok.length < res.assets.length) Alert.alert(IMAGE_REJECTED.title, IMAGE_REJECTED.body)
    setImages((prev) => [...prev, ...ok].slice(0, MAX_IMAGES))
  }

  const removeImage = (uri: string) => setImages((prev) => prev.filter((x) => x.uri !== uri))

  const submit = () => {
    if (!category) return
    create.mutate({ category, title, body, images }, { onSuccess: () => router.back(), onError: () => Alert.alert(POST_FAILED.title, POST_FAILED.body) })
  }

  return { category, setCategory, title, setTitle, body, setBody, images, pick, removeImage, canAddImage: images.length < MAX_IMAGES, ready, submit }
}

export const useComposeAuthor = () => {
  const me = useMyProfile().data
  const company = isCompanyViewer(useSessionUser())
  return me && !company ? profileAuthor(me) : null
}
