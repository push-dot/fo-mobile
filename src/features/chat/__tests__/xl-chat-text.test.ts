import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (f: string) => readFileSync(path.join(import.meta.dirname, '../components/entries', f), 'utf8')

describe('XL chat text (ChatBotHeaderXL)', () => {
  it('tracks the 21 pt lines at -0.015em, the board render', () => {
    expect(readFileSync(path.join(import.meta.dirname, '../constants.ts'), 'utf8')).toContain('XL_CHAT_TRACKING = -0.315')
    expect(readFileSync(path.join(import.meta.dirname, '../constants.ts'), 'utf8')).toContain('XL_LINE = { fontSize: 21, lineHeight: 31, letterSpacing: XL_CHAT_TRACKING }')
    expect(read('bot-block.tsx')).toContain('xlLine: XL_LINE')
    expect(read('bot-plain-list.tsx')).toContain('xlLine: XL_LINE')
    expect(read('user.tsx')).toContain('letterSpacing: XL_CHAT_TRACKING')
  })

  it('keeps the sources line at 14 pt instead of scaling it, so it stays on one line', () => {
    const sources = read('bot-sources.tsx')
    expect(sources.match(/allowFontScaling=\{!xl\}/g)).toHaveLength(2)
  })
})
