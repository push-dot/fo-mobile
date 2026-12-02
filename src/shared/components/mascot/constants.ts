import { valueAt } from './track'
import type { BlinkFrame, BodyTrack, DotFrame, Eyes, MascotMark, MascotMotion, MascotState, Pose, SparkFrame, Track } from './types'

export const STILL: MascotMotion = { mode: 'still' }

export const FILL = { width: '100%', height: '100%' } as const

export const MASCOT_SIZE = 36

export const MASCOT_STATES = ['idle', 'think', 'work', 'help', 'done'] as const

export const REST: Pose = { scale: 1, rotate: 0, sink: 0, lift: 0, squash: 1 }

export const BODY_TRACKS: Partial<Record<MascotState, BodyTrack>> = {
  idle: {
    duration: 3200,
    easing: 'ease-in-out',
    origin: '50% 90%',
    frame3: 0.5,
    keys: [
      [0, REST],
      [0.5, { ...REST, scale: 1.03 }],
      [1, REST],
    ],
  },
  work: {
    duration: 900,
    easing: 'ease-in-out',
    origin: '50% 90%',
    frame3: 0.5,
    keys: [
      [0, { ...REST, rotate: -6 }],
      [0.25, { ...REST, sink: 3 }],
      [0.5, { ...REST, rotate: 6 }],
      [0.75, { ...REST, sink: 3 }],
      [1, { ...REST, rotate: -6 }],
    ],
  },
  help: {
    duration: 2400,
    easing: 'ease-out',
    origin: '50% 100%',
    frame3: 0.97,
    keys: [
      [0, REST],
      [0.64, REST],
      [0.72, { ...REST, squash: 0.92 }],
      [0.84, { ...REST, lift: -0.08, squash: 1.02 }],
      [0.94, REST],
      [1, REST],
    ],
  },
}

export const BLINK: Track<BlinkFrame> = {
  duration: 4000,
  easing: 'ease',
  frame3: 0.4,
  keys: [
    [0, { lid: 1 }],
    [0.93, { lid: 1 }],
    [0.96, { lid: 0.12 }],
    [1, { lid: 1 }],
  ],
}

export const DOT: Track<DotFrame> = {
  duration: 1400,
  easing: 'ease',
  frame3: 0.4,
  keys: [
    [0, { opacity: 0.15 }],
    [0.4, { opacity: 1 }],
    [1, { opacity: 0.15 }],
  ],
}

export const DOT_STAGGER_MS = 200

export const SPARK: Track<SparkFrame> = {
  duration: 600,
  easing: 'ease-out',
  frame3: 1,
  keys: [
    [0, { opacity: 0, scale: 0.3 }],
    [0.4, { opacity: 1, scale: 1.15 }],
    [1, { opacity: 0, scale: 1 }],
  ],
}

export const SPARK_DELAY_MS = 400

export const LOOK_UP_MS = 300

export const SAMPLE_STEPS = 8

export const EYES: Record<MascotState, Eyes> = { idle: 'open', think: 'up', work: 'open', help: 'open', done: 'smile' }

export const MARK: Record<MascotState, MascotMark | null> = { idle: null, think: 'dots', work: null, help: 'badge', done: 'sparks' }

export const HELD = { lid: valueAt(BLINK, BLINK.frame3).lid, dot: valueAt(DOT, DOT.frame3).opacity, spark: valueAt(SPARK, SPARK.frame3).opacity }

export const HOLD = { body: 0, blink: 0, dots: -1, look: 1, spark: 1 } as const

export const FLICKER: readonly MascotState[] = ['think', 'work']

export const FLICKER_SETTLE_MS = 300

export const BODY = 'M36 10H68L90 32V78a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12V36A26 26 0 0 1 36 10Z'
export const FOLD_OUT = 'M68 10 90 32H76a8 8 0 0 1-8-8Z'
export const FOLD_IN = 'M72 14 86 28H76a4 4 0 0 1-4-4Z'

export const MOUTH = {
  d: 'M-6.5-6.2c4.4-.8 8.6-.8 13 0 .9.2 1.3 1 .8 1.8l-2.8 4.2 4.6 7.4c1 1.6-.1 3.6-2 3.6H-7.1c-1.9 0-3-2-2-3.6L-4.5-.2l-2.8-4.2c-.5-.8-.1-1.6.8-1.8Z',
  transform: 'translate(56 75.3) scale(1.36)',
}

export const EYE = { rx: 9.4, ry: 11.9, tilt: 33, pupilRx: 3.3, pupilRy: 3.9 }

export const EYES_AT = [
  { x: 39.3, y: 46, open: { x: 37.4, y: 41.2 }, up: { x: 38.9, y: 39.2 } },
  { x: 67.6, y: 54.6, open: { x: 65.4, y: 49.6 }, up: { x: 66.9, y: 47.6 } },
]

export const EYE_REACH = 13

export const LOOK_UP = { x: 2.5, y: -4 }

export const SMILES = ['M30.5 49 q8.8 -11 17.6 0', 'M58.8 57.6 q8.8 -11 17.6 0']
export const SMILE_WIDTH = 5.2

export const DOTS = { xs: [64, 76, 88], y: -1, r: 4.6 }

export const BADGE = { x: 90, y: 6, r: 13, bar: 'M90 0v7.5', barWidth: 3.4, dotY: 12.6, dotR: 2 }

export const SPARKS = [
  { d: 'M6 -1Q6 8 15 8Q6 8 6 17Q6 8 -3 8Q6 8 6 -1Z', x: 6, y: 8, reach: 9 },
  { d: 'M96 -5Q96 2 103 2Q96 2 96 9Q96 2 89 2Q96 2 96 -5Z', x: 96, y: 2, reach: 7 },
  { d: 'M100 39Q100 44 105 44Q100 44 100 49Q100 44 95 44Q100 44 100 39Z', x: 100, y: 44, reach: 5 },
]

export const MASCOT_LIST_SCALE = 100 / 52

export const UNREAD = { x: (52 + 3 - 7) * MASCOT_LIST_SCALE, y: (7 - 3) * MASCOT_LIST_SCALE, r: 7 * MASCOT_LIST_SCALE, ring: 9.5 * MASCOT_LIST_SCALE }
export const MASCOT_UNITS = 100
export const CSS_BEZIER = { ease: [0.25, 0.1, 0.25, 1], easeInOut: [0.42, 0, 0.58, 1], easeOut: [0, 0, 0.58, 1] } as const
