import { allowSites, muteBot, readBot, setBotPlan, setBots } from '../bots'
import { setMaterials } from '../materials'
import type { MockFlag, MockPattern } from '../types'

const MATERIAL_SET = /^materials:(?:(none|long)|(doc|bookmark|link):none)$/

export const BOT_FLAGS: readonly MockFlag[] = [
  ['bots:none', () => setBots('none')],
  ['bots:long', () => setBots('long')],
  ['bots:many', () => setBots('many')],
  ['bots:outcome', () => setBots('outcome')],
  [
    'bots:limit',
    () => {
      setBots('limit')
      setBotPlan('FREE')
    },
  ],
]

export const BOT_PATTERNS: readonly MockPattern[] = [
  [/^bot:(.+):muted$/, (m) => muteBot(m[1]!)],
  [/^bot:(.+):allowed$/, (m) => allowSites(m[1]!)],
  [/^bot:(.+):read$/, (m) => readBot(m[1]!)],
]

export const MATERIAL_PATTERNS: readonly MockPattern[] = [[MATERIAL_SET, (m) => setMaterials((m[1] ?? m[2]) as Parameters<typeof setMaterials>[0])]]
