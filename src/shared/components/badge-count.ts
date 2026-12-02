import { BADGE_MAX, BADGE_OVERFLOW } from './constants'

export const badgeCount = (count: number) => (count > BADGE_MAX ? BADGE_OVERFLOW : count)
