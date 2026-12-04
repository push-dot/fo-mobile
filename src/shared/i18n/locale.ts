import { readStoredLocale, storeLocale } from '@/shared/infrastructure/locale-store'
import { reloadApp } from '@/shared/infrastructure/reload-app'
import { DEFAULT_LOCALE, LOCALES } from './constants'
import type { Locale, LocalizedPair } from './types'

const isLocale = (value: string | null | undefined): value is Locale => LOCALES.some((locale) => locale === value)

const stored = readStoredLocale()

export const LOCALE: Locale = isLocale(stored) ? stored : DEFAULT_LOCALE

export const localized = <T,>(pair: LocalizedPair<T>): T => pair[LOCALE]

const storeWithRetry = (locale: Locale) => storeLocale(locale) || storeLocale(locale)

export const rememberLocale = (locale: string | undefined) => isLocale(locale) && (readStoredLocale() === locale || storeWithRetry(locale))

export const switchLocale = (locale: string | undefined) => {
  if (!isLocale(locale) || locale === LOCALE || !storeWithRetry(locale)) return false
  reloadApp()
  return true
}
