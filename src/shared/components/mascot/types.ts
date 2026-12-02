import type { ReactNode } from 'react'
import type { Animated, ViewStyle } from 'react-native'
import type { MascotColor } from '@/theme/types'
import type { HOLD, MASCOT_STATES } from './constants'

export type MascotState = (typeof MASCOT_STATES)[number]

export type MascotMotion = { mode: 'still' } | { mode: 'frame3' } | { mode: 'animate'; delayMs?: number }

export type Numbers = Record<string, number>

export type Ease = (t: number) => number

export type CssEasing = 'ease' | 'ease-in-out' | 'ease-out'

export type Track<T extends Numbers> = { duration: number; easing: CssEasing; frame3: number; keys: readonly (readonly [number, T])[] }

export type Pose = { scale: number; rotate: number; sink: number; lift: number; squash: number }

export type BodyTrack = Track<Pose> & { origin: string }

export type Eyes = 'open' | 'up' | 'smile'

export type MascotMark = 'dots' | 'badge' | 'sparks'

export type MascotProps = {
  size?: number
  state?: MascotState
  color?: MascotColor
  motion?: MascotMotion
  unread?: boolean
  accessibilityLabel?: string
}

export type AnimatedStyle = Animated.WithAnimatedValue<ViewStyle>

export type Drivers = Record<keyof typeof HOLD, Animated.Value>

export type MascotLayerProps = { x: number; y: number; reach: number; unit: number; style?: AnimatedStyle | null; children: ReactNode }

export type BlinkFrame = { lid: number }

export type DotFrame = { opacity: number }

export type SparkFrame = { opacity: number; scale: number }
