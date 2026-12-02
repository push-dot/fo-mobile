import { ACTIVE_HEADER_SYMBOLS, HEADER_SYMBOLS } from './constants'
import type { GlassAction } from './types'

export const headerSymbol = (a: GlassAction) => (a.active && ACTIVE_HEADER_SYMBOLS[a.icon]) || HEADER_SYMBOLS[a.icon]
