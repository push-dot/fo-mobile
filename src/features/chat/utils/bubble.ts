import { spacing } from '@/theme/tokens'
import { BUBBLE_PAD_X, BUBBLE_RATIO } from '../constants'

const lane = (width: number) => width - spacing[5] * 2

export const botBubbleMax = (width: number) => lane(width) * BUBBLE_RATIO.bot

export const botTextMax = (width: number, lead = 0) => botBubbleMax(width) - BUBBLE_PAD_X * 2 - lead

export const userBubbleMax = (width: number, chrome: number) => lane(width) * BUBBLE_RATIO.user + chrome
