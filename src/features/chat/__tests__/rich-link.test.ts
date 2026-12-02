import { describe, expect, it } from 'vitest'
import { splitBotText } from '../utils/bot-text'
import { RICH_LINK_TEXT } from './constants'

describe('a bubble line with a link', () => {
  it('keeps the markdown link in the paragraph for Rich to draw', () => {
    expect(splitBotText(RICH_LINK_TEXT.appliedLink)).toEqual([{ kind: 'paragraph', text: RICH_LINK_TEXT.appliedLink }])
  })
})
