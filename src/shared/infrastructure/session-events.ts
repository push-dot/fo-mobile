import type { SessionClearing } from './types'

const clearing = new Set<SessionClearing>()
const cleared = new Set<() => void>()

export const onSessionClearing = (fn: SessionClearing) => {
  clearing.add(fn)
  return () => void clearing.delete(fn)
}

export const runSessionClearing = async () => {
  for (const fn of clearing) await fn()
}

export const onSessionCleared = (fn: () => void) => {
  cleared.add(fn)
  return () => void cleared.delete(fn)
}

export const runSessionCleared = () => {
  for (const fn of cleared) fn()
}
