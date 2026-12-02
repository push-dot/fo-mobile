import { readSecure, writeSecure } from '@/shared/infrastructure/secure-storage'
import { THEME_KEYS, THEME_STORAGE_KEY } from './constants'
import type { ThemeChoice } from './types'

const isChoice = (value: string | null): value is ThemeChoice => THEME_KEYS.some((key) => key === value)

export const loadThemeChoice = async (): Promise<ThemeChoice> => {
  const raw = await readSecure(THEME_STORAGE_KEY).catch(() => null)
  return isChoice(raw) ? raw : 'system'
}

export const saveThemeChoice = (choice: ThemeChoice) => writeSecure(THEME_STORAGE_KEY, choice)
