import { localized } from '@/shared/i18n'
import { platformTheme } from '@/theme'
import agentDarkIcon from '@assets/tabs/tab-agent-dark.png'
import agentIcon from '@assets/tabs/tab-agent.png'
import homeIcon from '@assets/tabs/tab-home.png'
import homeOnIcon from '@assets/tabs/tab-home-on.png'
import hubIcon from '@assets/tabs/tab-hub.png'
import hubOnIcon from '@assets/tabs/tab-hub-on.png'
import myIcon from '@assets/tabs/tab-my.png'
import myOnIcon from '@assets/tabs/tab-my-on.png'
import socialIcon from '@assets/tabs/tab-social.png'
import socialOnIcon from '@assets/tabs/tab-social-on.png'
import type { TabStackOption } from './types'

export const TAB_DETAIL_SEGMENTS = ['postings', 'profiles', 'posts', 'notifications', 'search', 'offers', 'settings', 'docs', 'activity', '[botId]']

export const TAB_ICONS = {
  home: { default: homeIcon, selected: homeOnIcon },
  hub: { default: hubIcon, selected: hubOnIcon },
  social: { default: socialIcon, selected: socialOnIcon },
  my: { default: myIcon, selected: myOnIcon },
  agent: { light: agentIcon, dark: agentDarkIcon },
}

export const TABS = [
  { route: '(home)', name: localized({ ko: '홈', en: 'Home' }), icon: TAB_ICONS.home, asset: 'home' },
  { route: '(hub)', name: localized({ ko: '허브', en: 'Hub' }), icon: TAB_ICONS.hub, asset: 'hub' },
  { route: '(social)', name: localized({ ko: '소셜', en: 'Social' }), icon: TAB_ICONS.social, asset: 'social' },
  { route: '(bots)', name: 'Bot', mascot: TAB_ICONS.agent },
  { route: '(my)', name: localized({ ko: '마이', en: 'My' }), icon: TAB_ICONS.my, asset: 'my' },
] as const

export const TAB_BAR_HEIGHT = platformTheme.tabBarHeight - platformTheme.safeBottom

export const TAB_AGENT_XCASSET = { light: 'tab-agent', dark: 'tab-agent-dark' } as const

export const TAB_STACK_SCREENS: readonly (readonly [string, TabStackOption])[] = [
  ['postings/[id]', 'bar'],
  ['profiles/[id]', 'bar'],
  ['posts/[id]', 'bar'],
  ['notifications', 'bar'],
  ['search', 'barNoAnimation'],
  ['offers/index', 'bar'],
  ['offers/archived', 'bar'],
  ['offers/[id]', 'bar'],
  ['offers/[id]/messages', 'bar'],
  ['settings/index', 'bar'],
  ['settings/blocked', 'bar'],
  ['settings/career', 'bar'],
  ['settings/company', 'bar'],
  ['settings/legal', 'bar'],
  ['docs/[id]', 'bar'],
  ['docs/push/index', 'bar'],
  ['docs/push/[id]', 'bar'],
  ['activity/follows', 'bar'],
  ['activity/posts', 'bar'],
  ['activity/applications/[id]', 'bar'],
  ['bots/[botId]/index', 'barInstant'],
  ['bots/[botId]/profile', 'plain'],
  ['bots/[botId]/companies', 'plain'],
]

export const TAB_ROOTS = {
  bots: ['bots'],
  social: ['social'],
  my: ['my'],
  hub: ['hub'],
  home: ['index', 'jobs', 'bookmarks', 'my-activity', 'section/[kind]'],
} as const

export const TAB_STACK_OPTIONS = { headerShown: false } as const
