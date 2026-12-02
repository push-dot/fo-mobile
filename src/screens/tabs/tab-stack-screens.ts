import { Stack, type NativeStackNavigationOptions } from 'expo-router'
import { createElement } from 'react'
import { nativeHeaderOptions } from '@/shared/components'
import { instantNone } from '@/shared/navigation'
import { useColors } from '@/theme'
import { TAB_STACK_SCREENS } from './constants'
import type { TabScreenOptions as ScreenOptions, TabStackOption } from './types'

const OPTIONS: Record<TabStackOption, (bar: NativeStackNavigationOptions) => ScreenOptions> = {
  bar: (bar) => bar,
  barNoAnimation: (bar) => ({ ...bar, animation: 'none' }),
  barInstant: (bar) => (props) => ({ ...bar, ...instantNone(props) }),
  plain: () => undefined,
}

export const tabStackScreens = (bar: NativeStackNavigationOptions) =>
  TAB_STACK_SCREENS.map(([name, kind]) => createElement(Stack.Screen, { key: name, name, options: OPTIONS[kind](bar) }))

export const useTabStackScreens = (roots: readonly string[]) => {
  const bar = nativeHeaderOptions(useColors())
  return [...roots.map((name) => createElement(Stack.Screen, { key: name, name, options: bar })), ...tabStackScreens(bar)]
}
