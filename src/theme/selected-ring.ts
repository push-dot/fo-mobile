import { SELECTED_RING_WIDTH } from './constants'
import type { Colors } from './types'

export const selectedRing = (c: Pick<Colors, 'ac' | 'acSoft'>) => ({
  backgroundColor: c.acSoft,
  borderWidth: SELECTED_RING_WIDTH,
  borderColor: c.ac,
})
