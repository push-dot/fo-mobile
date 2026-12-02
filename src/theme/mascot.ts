import { MASCOT_PALETTES, PUSH_BOT_PALETTE } from './constants'
import { onAccent } from './on-accent'
import type { Colors, MascotColor, MascotPalette } from './types'

export const mascotPalette = (color: MascotColor, mode: 'light' | 'dark'): MascotPalette =>
  color === 'push' ? PUSH_BOT_PALETTE[mode] : MASCOT_PALETTES[color]

export const mascotAccent = (c: Pick<Colors, 't3' | 'orange' | 'green' | 'ac' | 'bg'>) => ({
  thinkDot: c.t3,
  helpBadge: c.orange,
  helpMark: onAccent,
  doneSpark: c.green,
  unread: c.ac,
  ring: c.bg,
})
