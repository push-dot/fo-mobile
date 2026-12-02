import { NATIVE_FONTS } from './constants'
import type { Weight } from './types'

export const fontFor = (weight: Weight) => ({ fontFamily: NATIVE_FONTS[weight] })
