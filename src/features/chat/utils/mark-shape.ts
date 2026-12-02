import { LOGO_SHAPE, MARK_RATIO } from '../constants'

export const markShape = (size: number, round?: boolean) => {
  if (round) return { radius: size / 2, font: size * MARK_RATIO.roundFont }
  const shape = LOGO_SHAPE[size]
  return { radius: shape?.radius ?? Math.round(size * MARK_RATIO.radius), font: shape?.font ?? size * MARK_RATIO.font }
}
