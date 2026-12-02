import { StyleSheet } from 'react-native-unistyles'
import { platformTheme } from './platform-theme'
import { palette, radius, shadow, spacing, type } from './tokens'

const themeOf = (mode: 'light' | 'dark') => ({
  mode,
  colors: palette[mode],
  shadow: shadow[mode],
  spacing,
  radius,
  type,
  platform: platformTheme,
})

export const themes = { light: themeOf('light'), dark: themeOf('dark') }

StyleSheet.configure({ themes, settings: { adaptiveThemes: true } })
