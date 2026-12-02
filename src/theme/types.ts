import type { ReactNode } from 'react'
import type { MASCOT_COLORS, THEME_KEYS } from './constants'
import type { nativeShadow } from './native-shadow'
import type { palette, type } from './tokens'
import type { themes } from './unistyles'

export type Colors = { [K in keyof typeof palette.light]: string }

export type Weight = '400' | '500' | '600' | '700' | '800'

export type NativeType = { fontSize: number; lineHeight: number; weight: Weight; letterSpacing: number }

export type TypeName = keyof typeof type

export type MascotColorName = (typeof MASCOT_COLORS)[number]

export type MascotColor = MascotColorName | 'push'

export type MascotPalette = { body: string; foldDark: string; foldLight: string }

export type ThemeChoice = (typeof THEME_KEYS)[number]

export type TabPlatform = 'ios' | 'android'

export type ThemePreferenceState = {
  choice: ThemeChoice
  ready: boolean
  hydrate: (choice: ThemeChoice) => void
  setChoice: (choice: ThemeChoice) => void
}

export type DesignThemeProviderProps = { children: ReactNode }

export type NativeShadows<T> = { [K in keyof T]: ReturnType<typeof nativeShadow> }

declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: typeof themes.light
    dark: typeof themes.dark
  }
}
