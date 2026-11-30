import { Stack, type NativeStackNavigationOptions } from 'expo-router'
import { createElement } from 'react'

export const TAB_DETAIL_SEGMENTS = ['postings', 'profiles', 'posts', 'notifications', 'search', 'offers', 'settings', 'docs', 'activity', '[botId]']

const isInstant = (params: unknown): boolean => {
  const p = params as { instant?: string; params?: unknown } | undefined
  return !!p && (!!p.instant || isInstant(p.params))
}

const instantNone = ({ route }: { route: { params?: unknown } }) => ({
  animation: isInstant(route.params) ? ('none' as const) : ('default' as const),
})


const SCREENS = (bar: NativeStackNavigationOptions): [string, NativeStackNavigationOptions | typeof instantNone | undefined][] => [
  ['postings/[id]', bar],
  ['profiles/[id]', bar],
  ['posts/[id]', bar],
  ['notifications', bar],
  ['search', { ...bar, animation: 'none' }],
  ['offers/index', bar],
  ['offers/archived', bar],
  ['offers/[id]', bar],
  ['offers/[id]/messages', bar],
  ['settings/index', bar],
  ['settings/blocked', bar],
  ['settings/career', bar],
  ['settings/company', bar],
  ['settings/legal', bar],
  ['docs/[id]', bar],
  ['docs/push/index', bar],
  ['docs/push/[id]', bar],
  ['activity/follows', bar],
  ['activity/posts', bar],
  ['activity/applications/[id]', bar],
  ['bots/[botId]/index', (props: { route: { params?: unknown } }) => ({ ...bar, ...instantNone(props) })],
  ['bots/[botId]/profile', undefined],
  ['bots/[botId]/companies', undefined],
]

export const tabStackScreens = (bar: NativeStackNavigationOptions) => SCREENS(bar).map(([name, options]) => createElement(Stack.Screen, { key: name, name, options }))
