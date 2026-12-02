import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { useSessionUserId } from '@/features/auth'
import { useHubFilterStore } from '@/features/hub'
import { hideSplash } from '@/shared/infrastructure'
import { createPersistGate } from '@/shared/infrastructure/snapshot-store'
import type { PersistGate } from '@/shared/infrastructure/types'
import {
  clearHomeSnapshot,
  hydrateHomeQueries,
  isHomeQueryKey,
  persistHomeSnapshotIfCurrent,
  readHomeSnapshot,
  removeHomeQueries,
  usePrefetchTabQueries,
} from './api/hooks'
import { HOME_SNAPSHOT_PERSIST_DELAY_MS, SPLASH_SNAPSHOT_TIMEOUT_MS } from './constants'
import { useHomeHydration } from './stores'
import { isSnapshotReady, shouldHideSplash } from './utils'

export const useHomeSnapshotReady = () => {
  const userId = useSessionUserId()
  const hydratedUser = useHomeHydration((s) => s.userId)
  return isSnapshotReady(userId, hydratedUser)
}

export const useSplashGate = () => {
  const sessionId = useSessionUserId()
  const snapshotReady = useHomeSnapshotReady()
  const [timeoutForUser, setTimeoutForUser] = useState<string | null>(null)
  const timedOut = sessionId !== null && timeoutForUser === sessionId
  const hidden = useRef(false)

  useEffect(() => {
    if (!sessionId) return
    const t = setTimeout(() => setTimeoutForUser(sessionId), SPLASH_SNAPSHOT_TIMEOUT_MS)
    return () => clearTimeout(t)
  }, [sessionId])

  useEffect(() => {
    if (hidden.current) return
    if (!shouldHideSplash({ hasSession: sessionId !== null, snapshotReady, timedOut })) return
    hidden.current = true
    void hideSplash()
  }, [sessionId, snapshotReady, timedOut])
}

export const useTabPrefetch = (ready: boolean) => {
  const prefetch = usePrefetchTabQueries()
  const run = useEffectEvent(() => {
    const { category, sheet } = useHubFilterStore.getState()
    prefetch(category, sheet)
  })
  useEffect(() => {
    if (ready) run()
  }, [ready])
}

export const useHomeSnapshotSync = () => {
  const qc = useQueryClient()
  const userId = useSessionUserId()
  const hydratedUser = useHomeHydration((s) => s.userId)
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
  const activeUser = useRef<string | null>(null)
  const gate = useRef<PersistGate | null>(null)
  const gateOf = () => (gate.current ??= createPersistGate(() => activeUser.current))

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach((t) => clearTimeout(t))
      pending.clear()
    }
  }, [])

  useEffect(() => {
    const prev = activeUser.current
    activeUser.current = userId
    if (userId || !prev) return
    gateOf().bumpGeneration()
    timers.current.forEach((t) => clearTimeout(t))
    timers.current.clear()
    removeHomeQueries(qc)
    useHomeHydration.setState({ userId: null })
    void clearHomeSnapshot(prev)
  }, [qc, userId])

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    gateOf().bumpGeneration()
    void (async () => {
      removeHomeQueries(qc)
      const snapshot = await readHomeSnapshot(userId)
      if (cancelled) return
      if (snapshot) hydrateHomeQueries(qc, snapshot)
      useHomeHydration.setState({ userId })
    })()
    return () => {
      cancelled = true
    }
  }, [qc, userId])

  useEffect(() => {
    if (!userId) return
    const pending = timers.current
    return qc.getQueryCache().subscribe((event) => {
      if (event.type !== 'updated' && event.type !== 'added') return
      const query = event.query
      if (query.state.status !== 'success') return
      if (!isHomeQueryKey(query.queryKey)) return
      const prev = pending.get(userId)
      if (prev) clearTimeout(prev)
      const generation = gateOf().currentGeneration()
      pending.set(
        userId,
        setTimeout(() => {
          pending.delete(userId)
          void persistHomeSnapshotIfCurrent(qc, userId, generation, gateOf())
        }, HOME_SNAPSHOT_PERSIST_DELAY_MS),
      )
    })
  }, [qc, userId])

  return isSnapshotReady(userId, hydratedUser)
}
