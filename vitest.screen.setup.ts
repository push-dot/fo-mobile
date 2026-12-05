import { cleanup } from '@testing-library/react'
import { createElement, type ReactNode } from 'react'
import { afterEach, vi } from 'vitest'

afterEach(cleanup)

HTMLCanvasElement.prototype.getContext = () => null

type Props = { children?: ReactNode; accessibilityLabel?: string }

const stub: unknown = new Proxy(function () {}, {
  get: (target, key) => (key === 'then' ? undefined : key === 'prototype' ? target.prototype : stub),
  apply: () => null,
  construct: () => stub as object,
})

const nativeModule = () =>
  new Proxy({ __esModule: true }, { get: (target, key) => (key in target ? target[key as keyof typeof target] : key === 'then' ? undefined : stub), has: () => true })

const NATIVE_MODULES = [
  'expo/fetch',
  'expo-apple-authentication',
  'expo-blur',
  'expo-clipboard',
  'expo-crypto',
  'expo-document-picker',
  'expo-file-system',
  'expo-glass-effect',
  'expo-haptics',
  'expo-iap',
  'expo-image-picker',
  'expo-linking',
  'expo-notifications',
  'expo-observe',
  'expo-secure-store',
  'expo-sharing',
  'expo-splash-screen',
  'expo-status-bar',
  'expo-web-browser',
  'expo-router/native-tabs',
  'expo-router/react-navigation',
  '@expo/ui',
  '@expo/ui/swift-ui',
  '@expo/ui/swift-ui/modifiers',
  '@expo/ui/jetpack-compose',
  '@expo/ui/jetpack-compose/modifiers',
  '@react-native-community/netinfo',
  'react-native-webview',
  'react-native-svg',
]

for (const name of NATIVE_MODULES) vi.doMock(name, nativeModule)

vi.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  SafeAreaProvider: ({ children }: Props) => children,
}))

vi.mock('expo-router', () => ({
  router: { push: vi.fn(), replace: vi.fn(), back: vi.fn() },
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  useLocalSearchParams: () => ({}),
  Link: ({ children }: Props) => children,
  Stack: { Screen: () => null },
}))

vi.mock('expo-image', () => ({ Image: ({ accessibilityLabel }: Props) => createElement('img', { 'aria-label': accessibilityLabel, alt: accessibilityLabel ?? '' }) }))

vi.mock('expo-linear-gradient', () => ({ LinearGradient: ({ children }: Props) => createElement('div', null, children) }))

vi.mock('@legendapp/list/react-native', () => ({
  LegendList: ({ data, renderItem }: { data: unknown[]; renderItem: (info: { item: unknown; index: number }) => ReactNode }) => createElement('div', null, data.map((item, index) => renderItem({ item, index }))),
}))
