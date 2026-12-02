import { AWAITING_CARD_ID, AWAITING_CONFIRM_PREFIX } from '../constants'
import type { LiveLine } from '../types'

export const awaitingLine = (text: string, since: Date): LiveLine => ({
  kind: 'waiting',
  since,
  for: text.startsWith(AWAITING_CONFIRM_PREFIX) ? 'confirm' : 'answer',
  cardId: AWAITING_CARD_ID,
  text,
})
