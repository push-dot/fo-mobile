import { create } from 'zustand'
import { SESSION_REFRESH_MARGIN_MS, SESSION_STORAGE_KEY } from './constants'
import { deleteSecure, readSecure, writeSecure } from './secure-storage'
import { runSessionCleared, runSessionClearing } from './session-events'
import type { SessionCandidate, SessionState, StoredSession } from './types'

export const expiresSoon = (session: StoredSession | null | undefined, now = Date.now()) =>
  session?.expiresAt !== undefined && session.expiresAt - SESSION_REFRESH_MARGIN_MS <= now

const isStored = (v: unknown): v is StoredSession => {
  const s = v as SessionCandidate | null
  return typeof s?.accessToken === 'string' && typeof s.user?.id === 'string'
}

export const useSession = create<SessionState>((set) => ({
  session: null,
  ready: false,
  load: async () => {
    const raw = await readSecure(SESSION_STORAGE_KEY).catch(() => null)
    let session: StoredSession | null = null
    if (raw) {
      try {
        const parsed: unknown = JSON.parse(raw)
        if (isStored(parsed)) session = parsed
      } catch {}
      if (!session) await deleteSecure(SESSION_STORAGE_KEY).catch(() => undefined)
    }
    set({ session, ready: true })
  },
  set: async (next) => {
    const session = next && next.expiresIn > 0 ? { ...next, expiresAt: Date.now() + next.expiresIn * 1000 } : next
    const hadSession = useSession.getState().session != null
    if (session) await writeSecure(SESSION_STORAGE_KEY, JSON.stringify(session))
    else await deleteSecure(SESSION_STORAGE_KEY).catch(() => undefined)
    if (hadSession && session === null) {
      await runSessionClearing()
      runSessionCleared()
    }
    set({ session })
  },
}))
