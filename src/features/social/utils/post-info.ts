import type { Post } from '@push/api-client'
import { timeAgo } from '@/shared/utils'
import { JOINER, VIEWS_COUNT } from '../constants'
import { categoryLabel } from './category-label'
import { postAuthor } from './post-author'

export const postInfo = (post: Pick<Post, 'author' | 'category' | 'createdAt'>, now: Date) =>
  [postAuthor(post.author).name, categoryLabel(post.category), timeAgo(post.createdAt, now)]
    .filter(Boolean)
    .join(JOINER)

export const authorLine = (post: Pick<Post, 'category' | 'createdAt' | 'viewCount'>, showViews: boolean, now: Date) => {
  const line = `${categoryLabel(post.category)}${JOINER}${timeAgo(post.createdAt, now)}`
  return showViews ? `${line}${JOINER}${VIEWS_COUNT(post.viewCount)}` : line
}
