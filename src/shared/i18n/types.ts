import type { LOCALES } from './constants'

export type Locale = (typeof LOCALES)[number]

export type LocalizedPair<T> = Record<Locale, T>
