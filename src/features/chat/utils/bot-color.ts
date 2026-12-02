import type { Bot } from '@/features/bots'
import type { MascotColor } from '@/theme/types'
import { PUSH_MASCOT_COLOR } from '../constants'

export const botColorOf = (bot: Bot | undefined): MascotColor => (bot?.kind === 'company' ? bot.color : PUSH_MASCOT_COLOR)
