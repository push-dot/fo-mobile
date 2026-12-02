import { GREETING_ROW_ID, RUNNING_ROW } from '../constants'
import type { ChatItem, GreetingInput, ThreadRow, ToolChatItem } from '../types'
import { threadGreeting } from './bot-copy'
import { isUsageExhausted } from './usage'

const isFailedStep = (item: ToolChatItem) => item.state === 'err' && !!item.error

export const isDrawn = (item: ChatItem) =>
  item.type !== 'think' && item.type !== 'worked' && !(item.type === 'tool' && !isFailedStep(item)) && !(item.type === 'error' && isUsageExhausted(item.code))

export const threadRows = (items: readonly ChatItem[], working: boolean): ThreadRow[] => {
  const drawn: ThreadRow[] = items.filter(isDrawn)
  return working ? [...drawn, RUNNING_ROW] : drawn
}

export const greetingRows = (input: GreetingInput): ChatItem[] =>
  input.greet && input.name ? [{ type: 'agentText', id: GREETING_ROW_ID, text: threadGreeting(input.name, input.postingTitle) }] : []

export const lastRowId = (rows: readonly ThreadRow[]) => rows.findLast((row) => row.type !== 'running')?.id
