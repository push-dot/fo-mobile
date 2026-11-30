import type { Post } from '@push/api-client'
import { categoryLabel } from './category-label'
import { postAuthor } from './post-author'
import { timeAgo } from './time-ago'

export const postInfo = (post: Pick<Post, 'author' | 'category' | 'createdAt'>, now?: Date) =>
  [postAuthor(post.author).name, categoryLabel(post.category), timeAgo(post.createdAt, now)]
    .filter(Boolean)
    .join(' · ')

export const authorLine = (post: Pick<Post, 'category' | 'createdAt' | 'viewCount'>, showViews: boolean, now?: Date) => {
  const line = `${categoryLabel(post.category)} · ${timeAgo(post.createdAt, now)}`
  return showViews ? `${line} · 조회 ${post.viewCount}` : line
}
