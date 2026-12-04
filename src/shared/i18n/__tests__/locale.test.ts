import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { EN_SCREEN, ENGLISH_SUFFIXES, FRAGMENT, HANGUL, KO_SCREEN, KOREAN_ON_PURPOSE, PLATFORM_THEME, SAMPLE_ARGS, SAMPLE_DATE, SKIPPED_DIRS, SRC_ROOT } from './constants'

vi.mock('react-native', async () => (await import('@/shared/components/__tests__/native-stubs')).stubs.reactNative)
vi.mock('@/theme', () => ({ platformTheme: PLATFORM_THEME }))

const root = fileURLToPath(SRC_ROOT)

const constantFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return SKIPPED_DIRS.includes(entry.name) ? [] : constantFiles(path)
    return entry.name === 'constants.ts' && readFileSync(path, 'utf8').includes('localized(') ? [path] : []
  })

const FILES = constantFiles(root)

const secureStore = (locale: string | null) => ({ getItem: () => locale, setItem: vi.fn(), getItemAsync: async () => locale, setItemAsync: async () => undefined, deleteItemAsync: async () => undefined })

const inLocale = async <T,>(locale: string | null, load: () => Promise<T>) => {
  vi.resetModules()
  vi.doMock('expo-secure-store', () => secureStore(locale))
  return load()
}

const loadConstants = (locale: string) =>
  inLocale(locale, async () => Object.fromEntries(await Promise.all(FILES.map(async (file) => [relative(root, file), (await import(file)) as Record<string, unknown>] as const))))

const plainKeys = (value: object) => Object.keys(value).every((key) => /^[\w$-]+$/.test(key))

const shape = (value: unknown): unknown => {
  if (typeof value === 'function') return 'function'
  if (Array.isArray(value)) return value.map(shape)
  if (value instanceof RegExp || value instanceof Set || value instanceof Map) return value.constructor.name
  if (value && typeof value === 'object') {
    if (!plainKeys(value)) return Object.values(value).map(shape)
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
  }
  return typeof value
}

const koreanLeft = (value: unknown, path: string): string[] => {
  if (typeof value === 'string') return HANGUL.test(value) ? [path] : []
  if (typeof value === 'function') {
    try {
      return koreanLeft(value(...SAMPLE_ARGS), path)
    } catch {
      return []
    }
  }
  if (Array.isArray(value)) return value.flatMap((item, i) => koreanLeft(item, `${path}.${i}`))
  if (value && typeof value === 'object' && !(value instanceof RegExp)) return Object.entries(value).flatMap(([key, item]) => koreanLeft(item, `${path}.${key}`))
  return []
}

const fragments = (ko: unknown, en: unknown, path: string): string[] => {
  if (typeof ko === 'string' && typeof en === 'string') return HANGUL.test(ko) && FRAGMENT.test(en) && !ENGLISH_SUFFIXES.some((allowed) => path.endsWith(allowed)) ? [`${path}: ${JSON.stringify(en)}`] : []
  if (Array.isArray(ko) && Array.isArray(en)) return ko.flatMap((item, i) => fragments(item, en[i], `${path}.${i}`))
  if (ko && en && typeof ko === 'object' && typeof en === 'object' && !(ko instanceof RegExp)) return Object.keys(ko).flatMap((key) => fragments((ko as Record<string, unknown>)[key], (en as Record<string, unknown>)[key], `${path}.${key}`))
  return []
}

const onPurpose = (path: string) => KOREAN_ON_PURPOSE.some((allowed) => path.endsWith(allowed) || path.includes(`${allowed}.`) || path.includes(`/${allowed}`))

describe('locale', () => {
  afterEach(() => {
    vi.doUnmock('expo-secure-store')
    vi.resetModules()
  })

  it('finds the localized constants files', () => {
    expect(FILES.length).toBeGreaterThan(15)
  })

  it('gives English the same keys, lengths, and value types as Korean', async () => {
    const ko = await loadConstants('ko')
    const en = await loadConstants('en')
    expect(shape(en)).toEqual(shape(ko))
  }, 30_000)

  it('keeps every English string a whole phrase, never a piece glued to a value', async () => {
    const ko = await loadConstants('ko')
    const en = await loadConstants('en')
    const left = Object.keys(ko).flatMap((file) => Object.keys(ko[file]!).flatMap((name) => fragments(ko[file]![name], en[file]![name], `${file} ${name}`)))
    expect(left).toEqual([])
  }, 30_000)

  it('leaves no Korean in English copy except the server-matched values', async () => {
    const en = await loadConstants('en')
    const left = Object.entries(en).flatMap(([file, mod]) => Object.entries(mod).flatMap(([name, value]) => koreanLeft(value, `${file} ${name}`)))
    expect(left.filter((path) => !onPurpose(path))).toEqual([])
  }, 30_000)

  it.each([
    ['ko', KO_SCREEN],
    [null, KO_SCREEN],
    ['fr', KO_SCREEN],
    ['en', EN_SCREEN],
  ])('shows the settings screen and tabs in the stored locale %s', async (locale, expected) => {
    const screen = await inLocale(locale, async () => {
      const my = await import('@/features/my/constants')
      const tabs = await import('@/screens/tabs/constants')
      const date = await import('@/shared/utils/date')
      return {
        settings: my.SETTINGS_TITLE,
        general: my.SETTINGS_GROUPS.general,
        logout: my.SETTINGS_ROWS.logout,
        home: tabs.TABS[0]?.name,
        monthDay: date.formatMonthDay(SAMPLE_DATE),
        clock: date.formatTime(SAMPLE_DATE),
      }
    })
    expect(screen).toEqual(expected)
  })

  const i18nWith = async (store: ReturnType<typeof secureStore>) => {
    const { reloadAppAsync } = await import('expo')
    vi.mocked(reloadAppAsync).mockClear()
    vi.resetModules()
    vi.doMock('expo-secure-store', () => store)
    return { i18n: await import('@/shared/i18n'), reload: vi.mocked(reloadAppAsync) }
  }

  it('restarts only when the user switches to another language', async () => {
    const store = secureStore('ko')
    const { i18n, reload } = await i18nWith(store)
    expect([i18n.switchLocale('ko'), i18n.switchLocale('fr'), i18n.switchLocale(undefined)]).toEqual([false, false, false])
    expect(store.setItem).not.toHaveBeenCalled()
    expect(i18n.switchLocale('en')).toBe(true)
    expect(store.setItem).toHaveBeenCalledWith('push-locale', 'en')
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('keeps a different server locale for the next launch without restarting', async () => {
    const store = secureStore('en')
    const { i18n, reload } = await i18nWith(store)
    expect(i18n.rememberLocale('ko')).toBe(true)
    expect(store.setItem).toHaveBeenCalledWith('push-locale', 'ko')
    expect(i18n.LOCALE).toBe('en')
    expect(reload).not.toHaveBeenCalled()
  })

  it('does not write again when the server locale is already stored', async () => {
    const store = secureStore('en')
    const { i18n } = await i18nWith(store)
    expect(i18n.rememberLocale('en')).toBe(true)
    expect(store.setItem).not.toHaveBeenCalled()
  })

  it('retries a failed write once, then reports the failure instead of restarting', async () => {
    const flaky = { ...secureStore('ko'), setItem: vi.fn().mockImplementationOnce(() => { throw new Error('locked') }) }
    const first = await i18nWith(flaky)
    expect(first.i18n.switchLocale('en')).toBe(true)
    expect(flaky.setItem).toHaveBeenCalledTimes(2)
    const broken = { ...secureStore('ko'), setItem: vi.fn(() => { throw new Error('locked') }) }
    const second = await i18nWith(broken)
    expect(second.i18n.switchLocale('en')).toBe(false)
    expect(second.i18n.rememberLocale('en')).toBe(false)
    expect(second.reload).not.toHaveBeenCalled()
  })
})
