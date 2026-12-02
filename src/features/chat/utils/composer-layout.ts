import { COMPOSER_ROW } from '../constants'
import type { ComposerLayout } from '../types'

export const settleComposerLayout = (prev: ComposerLayout, lines: number, length: number): ComposerLayout => {
  if (length === 0) return prev.box ? COMPOSER_ROW : prev
  if (!prev.box) return lines > 1 ? { box: true, wrapLength: length } : prev
  return lines <= 1 && length < prev.wrapLength ? COMPOSER_ROW : prev
}
