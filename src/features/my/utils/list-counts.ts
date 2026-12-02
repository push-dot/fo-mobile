import { POSTS_DEFAULT_VIEW, POSTS_VIEWS, MY_TEXT as T } from '../constants'
import type { ActivityList, PagedTotal, PostsView } from '../types'

export const peopleCount = (count: number) => `${count}${T.unitPeople}`

export const listTotal = (data: PagedTotal | undefined, fallback: number) => data?.page.total ?? fallback

export const asPostsView = (box?: string): PostsView => POSTS_VIEWS.find((v) => v.key === box)?.key ?? POSTS_DEFAULT_VIEW

export const postsEmptyList = (view: PostsView): ActivityList | null => (view === 'mine' ? 'posts' : view === 'saved' ? 'saved' : null)
