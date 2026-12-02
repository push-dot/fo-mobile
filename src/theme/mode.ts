import type { ThemeChoice } from './types'

export const themeMode = (choice: ThemeChoice, system: 'light' | 'dark' | null): 'light' | 'dark' => {
  if (choice === 'light' || choice === 'dark') return choice
  return system === 'dark' ? 'dark' : 'light'
}
