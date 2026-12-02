import { Animated, Easing } from 'react-native'
import { BLINK, DOT, DOTS, EYES, HELD, HOLD, LOOK_UP, LOOK_UP_MS, MARK, SPARK, SPARK_DELAY_MS, CSS_BEZIER, MASCOT_UNITS } from './constants'
import { bodyTrackOf, dotCycle, poseTransform, sampleCycle } from './motion'
import type { AnimatedStyle, CssEasing, Drivers, MascotState, Track } from './types'

export const EASE: Record<CssEasing, (t: number) => number> = {
  ease: Easing.bezier(...CSS_BEZIER.ease),
  'ease-in-out': Easing.bezier(...CSS_BEZIER.easeInOut),
  'ease-out': Easing.bezier(...CSS_BEZIER.easeOut),
}

export const DRIVERS = Object.keys(HOLD) as (keyof Drivers)[]

export const newDrivers = (): Drivers => ({
  body: new Animated.Value(HOLD.body),
  blink: new Animated.Value(HOLD.blink),
  dots: new Animated.Value(HOLD.dots),
  look: new Animated.Value(HOLD.look),
  spark: new Animated.Value(HOLD.spark),
})

const loop = (driver: Animated.Value, duration: number) =>
  Animated.loop(Animated.timing(driver, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true }))

const once = (driver: Animated.Value, duration: number, delay = 0, easing = Easing.linear) =>
  Animated.timing(driver, { toValue: 1, duration, delay, easing, useNativeDriver: true })

const cycle = <T extends Record<string, number>>(driver: Animated.Value, track: Track<T>, start?: number) => {
  const points = sampleCycle(track, EASE[track.easing], start)
  const inputRange = points.map((p) => p.at)
  return (pick: (value: T) => number | string) => driver.interpolate({ inputRange, outputRange: points.map((p) => pick(p.value)) as number[] })
}

const dotOpacity = (d: Drivers, index: number) => {
  const points = dotCycle(index, EASE[DOT.easing])
  return d.dots.interpolate({ inputRange: points.map((p) => p.at), outputRange: points.map((p) => p.value) })
}

export const layersOf = (state: MascotState, moves: boolean, size: number, d: Drivers) => {
  const unit = size / MASCOT_UNITS
  const track = bodyTrackOf(state)
  const up = EYES[state] === 'up'
  if (!moves) {
    return {
      body: {} as AnimatedStyle,
      eyes: { transform: [{ translateX: up ? LOOK_UP.x * unit : 0 }, { translateY: up ? LOOK_UP.y * unit : 0 }] } as AnimatedStyle,
      dots: DOTS.xs.map(() => ({ opacity: HELD.dot }) as AnimatedStyle),
      spark: null,
      loops: [],
      entry: [],
    }
  }
  const body = track && cycle(d.body, track)
  const spark = MARK[state] === 'sparks' ? cycle(d.spark, SPARK, 0) : null
  const lift = (to: number) => d.look.interpolate({ inputRange: [0, 1], outputRange: [0, to * unit] })
  return {
    body: (body
      ? {
          transformOrigin: track.origin,
          transform: [
            { rotate: body((p) => `${p.rotate}deg`) },
            { translateY: body((p) => poseTransform(p, size).translateY) },
            { scaleY: body((p) => p.squash) },
            { scale: body((p) => p.scale) },
          ],
        }
      : {}) as AnimatedStyle,
    eyes: {
      transform: [
        { translateX: up ? lift(LOOK_UP.x) : 0 },
        { translateY: up ? lift(LOOK_UP.y) : 0 },
        { scaleY: state === 'idle' ? cycle(d.blink, BLINK)((v) => v.lid) : HELD.lid },
      ],
    } as AnimatedStyle,
    dots: MARK[state] === 'dots' ? DOTS.xs.map((_, i) => ({ opacity: dotOpacity(d, i) }) as AnimatedStyle) : [],
    spark: spark && ({ opacity: spark((v) => v.opacity), transform: [{ scale: spark((v) => v.scale) }] } as AnimatedStyle),
    loops: [
      ...(track ? [loop(d.body, track.duration)] : []),
      ...(state === 'idle' ? [loop(d.blink, BLINK.duration)] : []),
      ...(MARK[state] === 'dots' ? [loop(d.dots, DOT.duration)] : []),
    ],
    entry: [...(up ? [once(d.look, LOOK_UP_MS, 0, EASE.ease)] : []), ...(spark ? [once(d.spark, SPARK.duration, SPARK_DELAY_MS)] : [])],
  }
}
