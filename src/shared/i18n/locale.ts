import { reloadApp } from '@/shared/infrastructure/reload-app'
import { readSecureNow, writeSecureNow } from '@/shared/infrastructure/secure-storage'
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, LOCALES } from './constants'
import type { Locale, LocalizedPair } from './types'

const isLocale = (value: string | null | undefined): value is Locale => LOCALES.some((locale) => locale === value)

const stored = readSecureNow(LOCALE_STORAGE_KEY)

export const LOCALE: Locale = isLocale(stored) ? stored : DEFAULT_LOCALE

export const localized = <T,>(pair: LocalizedPair<T>): T => pair[LOCALE]

export const applyLocale = (locale: string | undefined) => {
  if (!isLocale(locale) || locale === LOCALE) return
  writeSecureNow(LOCALE_STORAGE_KEY, locale)
  reloadApp()
}
