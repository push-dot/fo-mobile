import { AVATAR_TEXT, AVATAR_TEXT_RATIO } from '../constants'

export const avatarTextSize = (size: number) => AVATAR_TEXT[size] ?? Math.round(size * AVATAR_TEXT_RATIO)
