import { APPEAR } from '../constants'
import type { AppearAnimation, AppearKind, AppearOptions, AppearValue } from '../types'

export const appearMs = (kind: AppearKind, duration?: number) => duration ?? APPEAR[kind].ms

export const appearFrom = (kind: AppearKind) => ({ dy: APPEAR[kind].dy, scale: APPEAR[kind].scale })

export const appearMoves = (kind: AppearKind, still: boolean) => kind !== 'fade' && !still

export const playAppear = (value: AppearValue, opts: AppearOptions, start: () => AppearAnimation) => {
  if (opts.still) return undefined
  if (opts.reduce) {
    value.setValue(1)
    return undefined
  }
  const timing = start()
  return () => timing.stop()
}
