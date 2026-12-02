import type { MenuAction } from '@/shared/components'
import { HOME_MENU, HOME_MENU_ICON, HOME_MENU_SYMBOL, MASCOT_SPOKEN, PUSH_MENU_KEYS, ROW_STAGGER_MS, UNMUTE_ICON, UNMUTE_LABEL, UNMUTE_SYMBOL, BOT_TEXT as T } from '../constants'
import type { Bot, BotRow, BotSearch, SearchSectionLabels, HomeMenuKey, HomeMotion, HomeSearchItem } from '../types'

export const splitHome = (bots: readonly Bot[]) => ({
  push: bots.find((bot) => bot.kind === 'push'),
  companies: bots.filter((bot) => bot.kind !== 'push'),
})

export const homeRowLabel = (row: Pick<BotRow, 'name' | 'mascot' | 'line' | 'time'>) =>
  [`${row.name}${T.botSuffix}`, MASCOT_SPOKEN[row.mascot], row.line, row.time].filter((part) => part !== '').join(', ')

export const heroLabel = (unread: boolean) => (unread ? T.heroUnread : T.hero)

export const accountLabel = (name: string, plan: string | undefined) => (plan ? `${T.account}${name}, ${plan}` : `${T.account}${name}`)

const PUSH_KEYS: readonly HomeMenuKey[] = PUSH_MENU_KEYS

export const companyMenu = (kind: 'push' | 'company', muted: boolean) =>
  HOME_MENU.filter((item) => kind === 'company' || PUSH_KEYS.includes(item.key)).map((item) =>
    item.key === 'mute' && muted ? { ...item, label: UNMUTE_LABEL } : item,
  )

export const rowMotion = (index: number, held: boolean): HomeMotion => (held ? { mode: 'frame3' } : { mode: 'animate', delayMs: index * ROW_STAGGER_MS })

export const searchSections = (botCount: number, messageCount: number): SearchSectionLabels => ({
  ...(botCount > 0 ? { bots: `${T.botPrefix}${botCount}` } : {}),
  ...(messageCount > 0 ? { messages: `${T.conversations}${messageCount}` } : {}),
})

export const homeMenuActions = (bot: Bot, onMenu: (key: HomeMenuKey, bot: Bot) => void): MenuAction[] =>
  companyMenu(bot.kind, bot.muted).map((item) => ({
    key: item.key,
    label: item.label,
    destructive: item.destructive,
    systemImage: item.key === 'mute' && bot.muted ? UNMUTE_SYMBOL : HOME_MENU_SYMBOL[item.key],
    icon: item.key === 'mute' && bot.muted ? UNMUTE_ICON : HOME_MENU_ICON[item.key],
    onPress: () => onMenu(item.key, bot),
  }))

export const messageHitA11y = (botName: string, snippet: string, when: string) => `${botName}${T.botSuffix}, ${snippet}, ${when}`

export const homeSearchItems = (data: BotSearch | undefined, hint: boolean): HomeSearchItem[] => {
  if (!data || hint) return []
  const { bots: botTitle, messages: messageTitle } = searchSections(data.bots.length > 0 ? data.botTotal : 0, data.messages.length > 0 ? data.messageTotal : 0)
  return [
    ...(botTitle ? [{ kind: 'title' as const, key: 'title:bots', text: botTitle, gap: false }] : []),
    ...data.bots.map(({ bot, line }): HomeSearchItem => ({ kind: 'bot', key: `bot:${bot.id}`, bot, line })),
    ...(messageTitle ? [{ kind: 'title' as const, key: 'title:messages', text: messageTitle, gap: !!botTitle }] : []),
    ...data.messages.map((message): HomeSearchItem => ({ kind: 'message', key: `message:${message.messageId}`, message })),
  ]
}
