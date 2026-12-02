import type { Bot, BotColor } from '../types'

export const botColorOf = (bot: Bot): BotColor | 'push' => (bot.kind === 'push' ? 'push' : bot.color)
