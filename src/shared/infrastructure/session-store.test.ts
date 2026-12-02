import type { Session } from '@push/api-client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TEST_COPY } from './__tests__/constants'

const cancelQueries = vi.hoisted(() => vi.fn(async () => undefined))
const clearSpy = vi.hoisted(() => vi.fn())
const cache = vi.hoisted(() => new Map<string, unknown>())
const getItemAsync = vi.hoisted(() => vi.fn())
const setItemAsync = vi.hoisted(() => vi.fn(async () => undefined))
const deleteItemAsync = vi.hoisted(() => vi.fn(async () => undefined))

vi.mock('expo-secure-store', () => ({
  getItemAsync,
  setItemAsync,
  deleteItemAsync,
}))
const queryClient = vi.hoisted(() => ({
  cancelQueries,
  clear: () => {
    clearSpy()
    cache.clear()
  },
  setQueryData: (key: unknown[], data: unknown) => {
    cache.set(JSON.stringify(key), data)
  },
  getQueryData: (key: unknown[]) => cache.get(JSON.stringify(key)),
}))

const { onSessionClearing } = await import('./session-events')
onSessionClearing(async () => {
  await queryClient.cancelQueries()
  queryClient.clear()
})

const session = {
  accessToken: 'at',
  refreshToken: 'rt',
  expiresIn: 3600,
  user: { id: 'u1', displayName: TEST_COPY.kimSeojun, locale: 'ko' },
} satisfies Session

describe('useSession.set', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    cache.clear()
    getItemAsync.mockResolvedValue(null)
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: true })
  })

  it('clears the query cache when the session is cleared', async () => {
    const { useSession } = await import('./session-store')

    useSession.setState({ session, ready: true })
    queryClient.setQueryData(['me', 'profile'], { displayName: TEST_COPY.previousAccount })

    await useSession.getState().set(null)

    expect(cancelQueries).toHaveBeenCalled()
    expect(clearSpy).toHaveBeenCalled()
    expect(queryClient.getQueryData(['me', 'profile'])).toBeUndefined()
  })

  it('does not clear the query cache when signing in', async () => {
    const { useSession } = await import('./session-store')

    useSession.setState({ session: null, ready: true })
    queryClient.setQueryData(['me', 'profile'], { displayName: 'stash' })

    await useSession.getState().set(session)

    expect(clearSpy).not.toHaveBeenCalled()
    expect(queryClient.getQueryData(['me', 'profile'])).toEqual({ displayName: 'stash' })
  })

  it('tells the session listeners when the session is cleared', async () => {
    const { onSessionCleared } = await import('./session-events')
    const { useSession } = await import('./session-store')
    const listener = vi.fn()
    const off = onSessionCleared(listener)
    useSession.setState({ session, ready: true })
    await useSession.getState().set(null)
    off()
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('signs out even when the keychain delete fails', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session, ready: true })
    deleteItemAsync.mockRejectedValueOnce(new Error('keychain'))

    await useSession.getState().set(null)

    expect(useSession.getState().session).toBeNull()
    expect(clearSpy).toHaveBeenCalled()
  })
})

describe('useSession.load', () => {
  it('treats a corrupted stored session as signed out and drops it', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: false })
    getItemAsync.mockResolvedValue('{not json')

    await useSession.getState().load()

    expect(useSession.getState()).toMatchObject({ session: null, ready: true })
    expect(deleteItemAsync).toHaveBeenCalled()
  })

  it('restores a valid stored session', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: false })
    getItemAsync.mockResolvedValue(JSON.stringify(session))

    await useSession.getState().load()

    expect(useSession.getState()).toMatchObject({ session, ready: true })
  })

  it('boots signed out without deleting the session when the keychain read fails', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: false })
    deleteItemAsync.mockClear()
    getItemAsync.mockRejectedValue(new Error('locked'))

    await useSession.getState().load()

    expect(useSession.getState()).toMatchObject({ session: null, ready: true })
    expect(deleteItemAsync).not.toHaveBeenCalled()
  })

  it('drops a stored session with the wrong shape', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: false })
    deleteItemAsync.mockClear()
    getItemAsync.mockResolvedValue(JSON.stringify({ accessToken: 'at' }))

    await useSession.getState().load()

    expect(useSession.getState()).toMatchObject({ session: null, ready: true })
    expect(deleteItemAsync).toHaveBeenCalled()
  })
})

describe('expiresSoon', () => {
  it('flags a session within a minute of expiry', async () => {
    const { expiresSoon } = await import('./session-store')
    const now = 1_000_000
    expect(expiresSoon({ ...session, expiresAt: now + 30_000 }, now)).toBe(true)
    expect(expiresSoon({ ...session, expiresAt: now + 120_000 }, now)).toBe(false)
    expect(expiresSoon(session, now)).toBe(false)
  })

  it('stamps the expiry when a session is saved', async () => {
    const { useSession } = await import('./session-store')
    useSession.setState({ session: null, ready: true })
    const before = Date.now()
    await useSession.getState().set(session)
    expect(useSession.getState().session?.expiresAt).toBeGreaterThanOrEqual(before + 3_600_000)
  })
})
