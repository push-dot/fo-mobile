import type { MaterialRef } from './types'

export const ROUTES = {
  home: '/(app)/(stack)/(tabs)/(home)',
  myTab: '/(app)/(stack)/(tabs)/(my)/my',
  botHome: '/(app)/(stack)/(tabs)/(bots)/bots',
  search: '/search',
  hub: '/hub',
  social: '/social',
  compose: '/compose',
  myPosts: '/activity/posts',
  jobs: '/jobs',
  notifications: '/notifications',
  settings: '/settings',
  apply: '/apply',
  pushBot: '/bots/push',
  materialLinkAdd: '/materials/link-add',
  materialCreatePick: '/materials/create-pick',
} as const

export const botChatPath = (bot: string) => `/bots/${bot}` as const
export const botProfilePath = (bot: string) => `/bots/${bot}/profile` as const
export const botPickPath = (a: MaterialRef) => `/materials/pick?kind=${a.kind}&id=${a.id}` as const
export const materialDetailPath = (kind: string, id: string, forBot?: string) =>
  forBot ? (`/materials/${kind}/${id}?for=${forBot}` as const) : (`/materials/${kind}/${id}` as const)
export const materialPickerPath = (bot?: string) => (bot ? (`/material-picker?bot=${bot}` as const) : ('/material-picker' as const))
export const accountPath = (page?: 'plan') => (page ? ('/plan' as const) : ('/account' as const))
export const postingPath = (id: string) => `/postings/${id}` as const
export const profilePath = (userId: string) => `/profiles/${userId}` as const
export const postPath = (id: string) => `/posts/${id}` as const
export const offerDetailPath = (id: string) => `/offers/${id}` as const
export const docPath = (id: string) => `/docs/${id}` as const
export const pushDocPath = (id: string) => `/docs/push/${id}` as const
export const materialsPath = (forBot?: string) => (forBot ? (`/materials?for=${forBot}` as const) : ('/materials' as const))
export const ACCOUNT_PAGE_ROUTES = {
  plan: '/account/plan',
  usage: '/account/usage',
  memories: '/account/memories',
  basic: '/account/edit-profile/basic',
  hub: '/account/profile',
} as const
export const accountPagePath = (page: keyof typeof ACCOUNT_PAGE_ROUTES) => ACCOUNT_PAGE_ROUTES[page]
export const quickStartPath = (key: string) => `/quick-start/${key}` as const
export const quickStartAllPath = (key: string) => `/quick-start/${key}/all` as const
export const docRenamePath = (id: string) => `/docs/${id}/rename` as const
export const docToProfilePath = (id: string) => `/docs/${id}/to-profile` as const
export const pushDocRenamePath = (id: string) => `/docs/push/${id}/rename` as const
export const followingProfilePath = (userId: string) => `/profiles/${userId}?from=following` as const
export const bookmarkedPostingPath = (id: string) => `/postings/${id}?from=bookmark` as const
export const applicationPath = (id: string) => `/activity/applications/${id}` as const
export const editProfilePath = <S extends string>(section: S) => `/edit-profile/${section}` as const
export const offerPath = <B extends string>(id: string, box: B) => `/offers/${id}?box=${box}` as const
export const offerMessagesPath = <B extends string>(id: string, box: B) => `/offers/${id}/messages?box=${box}` as const
export const offerReplyPath = (id: string) => `/offers/${id}/reply` as const
