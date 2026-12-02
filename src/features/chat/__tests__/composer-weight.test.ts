import { describe, expect, it } from 'vitest'
import { composerWeight } from '../utils/composer-weight'
import { COMPOSER_WEIGHT_TEXT } from './constants'

describe('composerWeight', () => {
  it('draws a mention being typed at 600 (ChatEmpty partial mention, ChatMention bare @)', () => {
    expect(composerWeight('@')).toBe('600')
    expect(composerWeight(COMPOSER_WEIGHT_TEXT.moaMention)).toBe('600')
  })

  it('draws every other typed line at 400 (ChatKeyboardIOS)', () => {
    expect(composerWeight('')).toBe('400')
    expect(composerWeight(COMPOSER_WEIGHT_TEXT.fitNuriCloud)).toBe('400')
    expect(composerWeight(COMPOSER_WEIGHT_TEXT.fixMoapayResume)).toBe('400')
    expect(composerWeight(COMPOSER_WEIGHT_TEXT.emailAddress)).toBe('400')
  })
})
