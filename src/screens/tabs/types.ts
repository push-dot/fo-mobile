import type { NativeStackNavigationOptions } from 'expo-router'

export type TabStackOption = 'bar' | 'barNoAnimation' | 'barInstant' | 'plain'

export type TabScreenOptions = NativeStackNavigationOptions | ((props: { route: { params?: unknown } }) => NativeStackNavigationOptions) | undefined
