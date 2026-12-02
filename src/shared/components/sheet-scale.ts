import { spacing } from '@push/design-system'
import { FLOAT_SHEET_INSET, FLOAT_SHEET_MIN_IOS, DECIMAL_RADIX } from './constants'

export const floatingSheet = (windowWidth: number, iosVersion: string | number, homeInset: number, keyboardUp: boolean) => {
  if (!(parseInt(String(iosVersion), DECIMAL_RADIX) >= FLOAT_SHEET_MIN_IOS && homeInset > 0)) return null
  const width = windowWidth - 2 * FLOAT_SHEET_INSET
  const scale = keyboardUp ? 1 : windowWidth / width
  return { width, scale, marginBottom: (height: number) => (scale - 1) * height + spacing[5] * scale - homeInset }
}
