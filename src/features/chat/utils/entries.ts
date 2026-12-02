import { PLAN_REQUIRED_CODE, READ_OFF_CODE } from '../constants'
import type { ErrorChatItem, ErrorView, ToolChatItem } from '../types'
import { isUsageExhausted } from './usage'

export const errorView = (item: ErrorChatItem, canReadOff: boolean): ErrorView =>
  isUsageExhausted(item.code)
    ? 'hidden'
    : item.code === READ_OFF_CODE && canReadOff
      ? 'readOff'
      : item.code === PLAN_REQUIRED_CODE
        ? 'plan'
        : item.reason
          ? 'notice'
          : 'line'

export const fileDone = (progress: number | undefined) => progress === undefined || progress >= 1

export const failedToolText = (item: ToolChatItem) => (item.state === 'err' && item.error ? item.error : null)
