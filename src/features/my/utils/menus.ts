import type { MenuSection } from '@/shared/components'
import { POSTS_MENU_TITLES, POSTS_SORTS, POSTS_VIEWS, PUSH_DOC_GROUPS, PUSH_DOC_ITEMS, PUSH_DOC_POSTING_ONLY } from '../constants'
import type { PostsMenuPick, PostsMenuState, PostsView, PushDocAction, PushDocMenuDoc } from '../types'

export const postsTitle = (view: PostsView) => POSTS_VIEWS.find((v) => v.key === view)!.label

export const postsMenu = (
  current: PostsMenuState,
  pick: PostsMenuPick,
): MenuSection[] => [
  {
    key: 'view',
    title: POSTS_MENU_TITLES.view,
    check: 'trailing',
    actions: POSTS_VIEWS.map((v) => ({ ...v, selected: v.key === current.view, onPress: () => pick.view(v.key) })),
  },
  {
    key: 'sort',
    title: POSTS_MENU_TITLES.sort,
    check: 'trailing',
    actions: POSTS_SORTS.map((s) => ({ ...s, selected: s.key === current.sort, onPress: () => pick.sort(s.key) })),
  },
]

export const pushDocMenu = (doc: PushDocMenuDoc, on: Record<PushDocAction, () => void>): MenuSection[] =>
  PUSH_DOC_GROUPS.map(({ key, actions }) => ({
    key,
    actions: actions
      .filter((a) => !PUSH_DOC_POSTING_ONLY.includes(a) || doc.hasPosting)
      .map((a) => ({ key: a, ...PUSH_DOC_ITEMS[a], onPress: on[a] })),
  }))
