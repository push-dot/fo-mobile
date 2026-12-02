import { BODY_TRACKS, DOT, DOT_STAGGER_MS, FLICKER, FLICKER_SETTLE_MS, HELD, HOLD, SAMPLE_STEPS } from './constants'
import { valueAt } from './track'
import type { Ease, MascotMotion, MascotState, Numbers, Pose, Track } from './types'

export const bodyTrackOf = (state: MascotState) => BODY_TRACKS[state]

export const sampleCycle = <T extends Numbers>(track: Track<T>, ease: Ease, start = track.frame3, steps = SAMPLE_STEPS) => {
  const stops = track.keys.slice(1).flatMap(([to], i) => {
    const from = track.keys[i]![0]
    return Array.from({ length: steps }, (_, k) => from + ((to - from) * k) / steps)
  })
  const inputs = [...new Set([0, ...stops.map((p) => (p - start + 1) % 1)])].sort((a, b) => a - b)
  return [...inputs, 1].map((at) => ({ at, value: valueAt(track, start + at > 1 ? start + at - 1 : start + at, ease) }))
}

export const dotCycle = (index: number, ease: Ease) => [
  { at: HOLD.dots, value: HELD.dot },
  ...sampleCycle(DOT, ease, (1 - (index * DOT_STAGGER_MS) / DOT.duration) % 1).map((p) => ({ at: p.at, value: p.value.opacity })),
]

export const poseTransform = (p: Pose, size: number) => ({ rotate: p.rotate, translateY: p.sink + p.lift * size, scaleY: p.squash, scale: p.scale })

export const resolveMotion = (motion: MascotMotion, reduceMotion: boolean): MascotMotion =>
  motion.mode === 'animate' && reduceMotion ? { mode: 'frame3' } : motion

export const settleMs = (from: MascotState, to: MascotState) => (from !== to && FLICKER.includes(from) && FLICKER.includes(to) ? FLICKER_SETTLE_MS : 0)
