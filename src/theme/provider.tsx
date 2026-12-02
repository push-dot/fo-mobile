import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router'
import { navigationColors } from './navigation-colors'
import { useColors, useThemeMode } from './hooks'
import type { DesignThemeProviderProps } from './types'

const DesignThemeProvider = ({ children }: DesignThemeProviderProps) => {
  const mode = useThemeMode()
  const colors = useColors()
  const base = mode === 'dark' ? DarkTheme : DefaultTheme
  const value = { ...base, colors: { ...base.colors, ...navigationColors(colors) } }
  return <ThemeProvider value={value}>{children}</ThemeProvider>
}

export default DesignThemeProvider
