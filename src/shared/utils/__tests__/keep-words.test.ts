import { describe, expect, it } from 'vitest'
import { WORD_JOINER as WJ } from '../constants'
import { keepPartsWhole, keepWordsWhole } from '../text'
import { TEST_COPY } from './constants'

describe('keepWordsWhole', () => {
  it('forbids a break at a middle dot inside a word and around its brackets', () => {
    expect(keepWordsWhole(TEST_COPY.engineerTitle)).toBe(TEST_COPY.engineerTitleKept)
    expect(keepWordsWhole(TEST_COPY.kotlinSpringParticle)).toBe(TEST_COPY.kotlinSpringParticleKept)
  })

  it('keeps a Latin word, its hyphens and the Hangul particle after it in one piece', () => {
    expect(keepWordsWhole(TEST_COPY.repoFound)).toBe(TEST_COPY.repoFoundKept)
    expect(keepWordsWhole(TEST_COPY.versionRaised)).toBe(TEST_COPY.versionRaisedKept)
    expect(keepWordsWhole(TEST_COPY.resumePdfWord)).toBe(TEST_COPY.resumePdfWordKept)
  })

  it('leaves spaced dots, spaced hyphens, plain words and an already joined word alone', () => {
    expect(keepWordsWhole(TEST_COPY.devFourYears)).toBe(TEST_COPY.devFourYearsKept)
    expect(keepWordsWhole(TEST_COPY.greeting)).toBe(TEST_COPY.greeting)
    expect(keepWordsWhole(TEST_COPY.githubDone)).toBe(TEST_COPY.githubDone)
    for (const s of [TEST_COPY.paymentSettlement, TEST_COPY.repoParticle, TEST_COPY.kotlinSpringParticle]) expect(keepWordsWhole(keepWordsWhole(s))).toBe(keepWordsWhole(s))
  })
})

describe('keepPartsWhole', () => {
  it('puts the joiner of a seam between nested parts at the start of the next part', () => {
    expect(keepPartsWhole([TEST_COPY.notInResume, 'payment-retry-lab', TEST_COPY.foundTail])).toEqual([
      TEST_COPY.notInResume,
      `payment${WJ}-${WJ}retry${WJ}-${WJ}lab`,
      TEST_COPY.foundTailKept,
    ])
  })

  it('keeps the characters of every part, joiners aside', () => {
    const parts = [TEST_COPY.paymentDot, TEST_COPY.settlementKotlin, TEST_COPY.particleSpace, 'a-b']
    expect(keepPartsWhole(parts).map((p) => p.replaceAll(WJ, ''))).toEqual(parts)
  })
})
