import { BYTES_PER_MB_DISPLAY, PERCENT } from '../constants'
import type { UploadProgress } from '../types'

export const uploadPercent = (u: UploadProgress) => Math.round(u.progress * PERCENT)

export const uploadSizeLine = (u: UploadProgress) =>
  `${((u.size * u.progress) / BYTES_PER_MB_DISPLAY).toFixed(1)} / ${(u.size / BYTES_PER_MB_DISPLAY).toFixed(1)}MB`
