import type { Ease, Numbers, Track } from './types'

const mix = <T extends Numbers>(a: T, b: T, t: number) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k]! + (b[k]! - a[k]!) * t])) as T

export const valueAt = <T extends Numbers>(track: Track<T>, progress: number, ease: Ease = (t) => t): T => {
  const i = Math.max(1, track.keys.findIndex(([at]) => at >= progress))
  const [from, a] = track.keys[i - 1]!
  const [to, b] = track.keys[i]!
  return mix(a, b, ease((progress - from) / (to - from)))
}
