import { describe, expect, it } from 'vitest'
import { homeChrome } from './home-chrome'

describe('homeChrome', () => {
  it('fixes the text size only in the XL board, where the board draws pixels', () => {
    expect(homeChrome(true).noScale).toBe(false)
    expect(homeChrome(false).noScale).toBeUndefined()
  })
})
