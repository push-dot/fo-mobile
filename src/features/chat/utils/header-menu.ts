import { HEADER_MENU, HEADER_MENU_COPY } from '../constants'
import type { BotKind, HeaderMenuItem } from '../types'
import { botSpokenName } from './bot-copy'

const MENU: Record<BotKind, HeaderMenuItem[]> = {
  push: [HEADER_MENU.profile, HEADER_MENU.find, HEADER_MENU.clear],
  company: [HEADER_MENU.profile, HEADER_MENU.find, HEADER_MENU.delete],
}

export const botHeaderMenu = (kind: BotKind): HeaderMenuItem[] => MENU[kind]

export const clearChatConfirm = () => HEADER_MENU_COPY.clear

export const deleteBotConfirm = (name: string) => ({ ...HEADER_MENU_COPY.delete, title: `${botSpokenName(name)}${HEADER_MENU_COPY.deleteTitleSuffix}` })
