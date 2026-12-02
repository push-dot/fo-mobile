import { isGlassEffectAPIAvailable } from 'expo-glass-effect'
import type { NativeStackHeaderItem, NativeStackNavigationOptions } from 'expo-router'
import { Platform } from 'react-native'
import { fontFor, type, type Colors } from '@/theme'
import { badgeCount } from './badge-count'
import { NATIVE_TEXT_ITEM_SIZE } from './constants'
import { headerSymbol } from './header-symbols'
import { menuSections } from './menu-action'
import type { GlassAction, MenuAction, TextBarItemOptions } from './types'

const ios = Platform.OS === 'ios'

export const nativeBarItems = ios && isGlassEffectAPIAvailable()

const menuItem = (a: MenuAction) => ({
  type: 'action' as const,
  label: a.label,
  icon: a.systemImage ? { type: 'sfSymbol' as const, name: a.systemImage } : undefined,
  state: a.selected ? ('on' as const) : undefined,
  destructive: a.destructive,
  onPress: a.onPress,
})

const barItem = (a: GlassAction, c: Colors): NativeStackHeaderItem => {
  const shared = {
    label: a.label,
    accessibilityLabel: a.label,
    identifier: a.icon,
    icon: { type: 'sfSymbol' as const, name: headerSymbol(a)! },
    tintColor: a.active ? c.acText : a.color ? c[a.color] : undefined,
    badge: a.badge ? { value: badgeCount(a.badge) } : undefined,
    disabled: a.disabled,
  }
  if (!a.menu) return { ...shared, type: 'button', onPress: a.onPress ?? (() => undefined) }
  const sections = menuSections(a.menu)
  const items =
    sections.length === 1 && !sections[0]!.title
      ? sections[0]!.actions.map(menuItem)
      : sections.map((s) => ({ type: 'submenu' as const, label: s.title ?? '', inline: true, items: s.actions.map(menuItem) }))
  return { ...shared, type: 'menu', menu: { items } }
}

export const headerActionItems = (actions: GlassAction[], c: Colors, separate = false): NativeStackHeaderItem[] | undefined =>
  nativeBarItems && actions.every(headerSymbol) ? actions.map((a) => ({ ...barItem(a, c), ...(separate ? { sharesBackground: false } : {}) })) : undefined

export const textBarItem = (c: Colors, label: string, onPress: () => void, opts: TextBarItemOptions = {}): NativeStackHeaderItem => ({
  type: 'button',
  label,
  onPress,
  disabled: opts.disabled,
  width: opts.width,
  ...(opts.separate ? { sharesBackground: false } : {}),
  labelStyle: { ...fontFor('700'), fontWeight: '700', fontSize: opts.fontSize ?? NATIVE_TEXT_ITEM_SIZE, color: c.t1 },
})

export const nativeHeaderOptions = (c: Colors): NativeStackNavigationOptions =>
  ios
    ? {
        headerShown: true,
        title: '',
        headerTransparent: true,
        headerBackButtonDisplayMode: 'minimal',
        headerShadowVisible: false,
        headerTintColor: c.t1,
        headerTitleStyle: { ...fontFor('700'), fontSize: type.h3.fontSize, color: c.t1 },
      }
    : {}
