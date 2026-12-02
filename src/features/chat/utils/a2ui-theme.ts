import { NATIVE_FONTS } from '@/theme/constants'
import { radius } from '@/theme/tokens'
import type { Colors } from '@/theme/types'
import { A2UI_MISSING_TOKENS, A2UI_THEME_COLORS } from '../constants'

export const a2uiThemeJson = (c: Colors, os: 'ios' | 'android', strict = false) => {
  if (strict) {
    const missing = A2UI_THEME_COLORS.filter((k) => !c[k])
    if (missing.length) throw new Error(`${A2UI_MISSING_TOKENS} ${missing.join(', ')}`)
  }
  return JSON.stringify({
    colors: Object.fromEntries(A2UI_THEME_COLORS.map((k) => [k, c[k]])),
    fonts: NATIVE_FONTS,
    radius: {
      xs: radius.xs,
      sm: radius.sm,
      md: radius.md,
      lg: radius.lg,
      pill: radius.pill,
      surface: os === 'ios' ? radius.lg : radius.sm,
    },
  })
}
