import { MY_TEXT as T } from '../constants'

export const tenureLabel = (years: number | null) => (years == null ? '' : years <= 0 ? T.newcomer : `${years}${T.tenureSuffix}`)
