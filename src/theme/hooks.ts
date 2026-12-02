import { useCallback, useEffect } from 'react'
import { Appearance, useColorScheme } from 'react-native'
import { UnistylesRuntime } from 'react-native-unistyles'
import { themeMode } from './mode'
import { useThemePreference } from './preference'
import { loadThemeChoice, saveThemeChoice } from './storage'
import { palette, shadow } from './tokens'
import type { Colors, ThemeChoice } from './types'

export const useThemeMode = (): 'light' | 'dark' => {
  const system = useColorScheme()
  const choice = useThemePreference((s) => s.choice)
  return themeMode(choice, system === 'dark' ? 'dark' : system === 'light' ? 'light' : null)
}

export const useColors = (): Colors => (useThemeMode() === 'dark' ? palette.dark : palette.light)

export const useShadow = () => (useThemeMode() === 'dark' ? shadow.dark : shadow.light)

const applyChoice = (choice: ThemeChoice) => {
  if (choice === 'system') return UnistylesRuntime.setAdaptiveThemes(true)
  UnistylesRuntime.setAdaptiveThemes(false)
  UnistylesRuntime.setTheme(choice)
}

export const useThemeBootstrap = () => {
  const choice = useThemePreference((s) => s.choice)
  const ready = useThemePreference((s) => s.ready)
  const hydrate = useThemePreference((s) => s.hydrate)
  useEffect(() => void loadThemeChoice().then(hydrate), [hydrate])
  useEffect(() => {
    applyChoice(choice)
    Appearance.setColorScheme(choice === 'system' ? 'unspecified' : choice)
  }, [choice])
  return ready
}

export const useSetThemeChoice = () => {
  const setChoice = useThemePreference((s) => s.setChoice)
  return useCallback(
    async (choice: ThemeChoice) => {
      await saveThemeChoice(choice)
      setChoice(choice)
    },
    [setChoice],
  )
}
