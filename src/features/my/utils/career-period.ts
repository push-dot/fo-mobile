import type { Career } from '@push/api-client'
import { ymLabel } from './ym-label'
import { MY_TEXT as T } from '../constants'

export const careerPeriod = (c: Pick<Career, 'startedOn' | 'endedOn'>) =>
  `${ymLabel(c.startedOn)} – ${c.endedOn ? ymLabel(c.endedOn) : T.now}`
