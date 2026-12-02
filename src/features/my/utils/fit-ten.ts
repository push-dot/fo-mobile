import { FIT_SCALE } from '../constants'

export const fitTen = (score: number | null | undefined) => (score == null ? '' : (score / FIT_SCALE).toFixed(1))
