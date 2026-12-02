import { EMPTY_SCREEN_TOP } from './constants'

export const emptyAreaPadding = (windowTop: number) => Math.max(0, EMPTY_SCREEN_TOP - windowTop)
