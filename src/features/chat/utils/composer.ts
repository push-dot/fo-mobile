import { COMPOSER_COPY, MENTION_MARK } from '../constants'

export const composerCanSend = (value: string, sending?: boolean, disabled?: boolean) => {
  const typed = value.trim()
  return typed.length > 0 && typed !== MENTION_MARK && !sending && !disabled
}

export const lineCount = (height: number, lineHeight: number, fontScale: number) => Math.max(1, Math.round(height / (lineHeight * fontScale)))

export const detachLabel = (name: string) => `${name} ${COMPOSER_COPY.detachSuffix}`
