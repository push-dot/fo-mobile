import { describe, expect, it } from 'vitest'
import { EMPTY_SCREEN_TOP } from '../constants'
import { emptyAreaPadding } from '../empty-note-style'

describe('empty area padding', () => {
  it('pads every empty state down to the same screen height', () => {
    expect(emptyAreaPadding(100)).toBe(EMPTY_SCREEN_TOP - 100)
    expect(emptyAreaPadding(200) + 200).toBe(emptyAreaPadding(100) + 100)
  })

  it('adds nothing when the area already starts below that height', () => {
    expect(emptyAreaPadding(EMPTY_SCREEN_TOP + 40)).toBe(0)
  })
})
