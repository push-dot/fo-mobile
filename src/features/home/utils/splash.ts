import type { SplashHideInputs } from '../types'

export const shouldHideSplash = (s: SplashHideInputs): boolean => !s.hasSession || s.snapshotReady || s.timedOut

export const isSnapshotReady = (userId: string | null, hydratedUser: string | null) => !userId || hydratedUser === userId
