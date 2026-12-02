import { MIN_SHEET_SCROLL, SHEET_TOP_GAP } from './constants'
import type { LayerShadow } from './types'

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')

export const toBoxShadow = ({ shadowColor, shadowOpacity, shadowRadius, shadowOffset }: LayerShadow) =>
  `${shadowOffset.width}px ${shadowOffset.height}px ${shadowRadius * 2}px rgba(${channels(shadowColor)},${shadowOpacity})`

export const sheetScrollMax = (windowHeight: number, insetTop: number, keyboard: number, chrome: number, cap: number, scale = 1) =>
  Math.max(MIN_SHEET_SCROLL, Math.min(windowHeight * cap, (windowHeight - insetTop - SHEET_TOP_GAP - keyboard) / scale - chrome))
