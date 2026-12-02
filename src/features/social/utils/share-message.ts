import type { Post } from '@push/api-client'
import { postPath } from '@/shared/navigation/routes'

export const postUrl = (webBaseUrl: string, id: string) => `${webBaseUrl}${postPath(id)}`

export const postShareMessage = (webBaseUrl: string, id: string, post?: Pick<Post, 'title'>) =>
  `${post ? `${post.title}\n` : ''}${postUrl(webBaseUrl, id)}`
