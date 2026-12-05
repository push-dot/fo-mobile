import { LOCALE_STORAGE_KEY } from './constants'
import { readSecureNow, writeSecureNow } from './secure-storage'

export const readStoredLocale = () => readSecureNow(LOCALE_STORAGE_KEY)

export const storeLocale = (locale: string) => {
  try {
    writeSecureNow(LOCALE_STORAGE_KEY, locale)
    return true
  } catch {
    return false
  }
}
