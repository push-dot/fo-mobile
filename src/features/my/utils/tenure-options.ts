import { TENURE_MAX, TENURE_MAX_LABEL } from '../constants'
import { tenureLabel } from './tenure-label'

export const tenureOptions = () =>
  Array.from({ length: TENURE_MAX + 1 }, (_, n) => ({ key: n, label: n === TENURE_MAX ? TENURE_MAX_LABEL : tenureLabel(n) }))

export const tenureIndex = (years: number | null) => (years == null ? -1 : Math.min(years, TENURE_MAX))
