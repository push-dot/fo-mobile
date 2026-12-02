import type { Comment, PostCategory, Post } from '@push/api-client'
import type { ReactNode, RefObject, ComponentRef } from 'react'
import type { StyleProp, ViewStyle, TextInput, ImageStyle } from 'react-native'
import type { MenuAction } from '@/shared/components'

export type SocialImage = {
  uri: string
  name: string | null | undefined
  mimeType: string | null | undefined
  size: number | null | undefined
}

export type SocialAuthorView = {
  name: string
  avatarUrl: string | null
  company: boolean
  verifiedCompany: string | null
}

export type ThreadedComment = Comment & { reply: boolean }

export type ReplyTarget = { id: string; name: string }

export type NewPost = { category: PostCategory; title: string; body: string; images: SocialImage[] }

export type PostImageFile = { uri: string; fileName?: string | null; mimeType?: string | null; fileSize?: number | null }

export type Invalidator = { invalidateQueries: (arg: { queryKey: readonly (string | null)[] }) => Promise<unknown> }

export type AuthorNameProps = { author: SocialAuthorView; v: 'b2' | 'c1'; children?: ReactNode }

export type AuthorRowProps = { post: Post; size: number; showViews?: boolean }

export type BandProps = { style?: StyleProp<ViewStyle> }

export type CommentComposerProps = {
  postId: string
  replyTo: ReplyTarget | null
  onClearReply: () => void
  inputRef: RefObject<ComponentRef<typeof TextInput> | null>
}

export type CommentRowProps = { comment: Comment; reply: boolean; onReply: () => void }

export type ComposeAuthorProps = { author: SocialAuthorView }

export type ComposeCategoryFieldProps = { category: PostCategory | null; onPick: (category: PostCategory) => void }

export type ComposeImageStripProps = { images: SocialImage[]; canAdd: boolean; onAdd: () => void; onRemove: (uri: string) => void }

export type GridImageProps = { url: string | undefined; style: StyleProp<ImageStyle> }

export type ImageGridProps = { urls: string[]; row: number }

export type PostCardProps = { post: Post }

export type PostHeaderProps = { post: Post }

export type CreatePostBody = { category: PostCategory; title: string; body: string; imageKeys: string[] }

export type CommentVars = { text: string; parentId?: string }

export type PostMenuGroup = { key: string; actions: MenuAction[] }
