import { describe, expect, it } from 'vitest'
import { clampLines, dotted, longestFit } from '../text'
import { TEST_COPY } from './constants'

describe('clampLines', () => {
  it('keeps the first lines whole when the text needs more', () => {
    expect(clampLines([TEST_COPY.nuriCloudSpace, TEST_COPY.platformKoreaSpace, TEST_COPY.pangyoCampus], 2)).toEqual([TEST_COPY.nuriCloudSpace, TEST_COPY.platformKoreaSpace])
  })

  it('returns null when every line fits', () => {
    expect(clampLines([TEST_COPY.nuriCloudSpace, TEST_COPY.platformKorea], 2)).toBeNull()
    expect(clampLines([TEST_COPY.oneLine], 2)).toBeNull()
  })

  it('drops the word joiners the text component adds and a trailing line break', () => {
    expect(clampLines([TEST_COPY.moapayBackendJoined, TEST_COPY.secondLineSpace, TEST_COPY.third], 2)).toEqual([TEST_COPY.moapayBackend, TEST_COPY.secondLineSpace])
  })

  it('cuts a single line the same way', () => {
    expect(clampLines([TEST_COPY.nuriPlatformSpace, TEST_COPY.pangyoPlatform], 1)).toEqual([TEST_COPY.nuriPlatformSpace])
  })

  it('lists the last line cut after each character, each followed by the dots', () => {
    expect(dotted(TEST_COPY.goodPlaceSpace)).toEqual([TEST_COPY.dottedOne, TEST_COPY.dottedTwo, TEST_COPY.dottedThree, TEST_COPY.dottedFour, TEST_COPY.dottedFive, TEST_COPY.dottedSix, TEST_COPY.dottedSeven, TEST_COPY.dottedEight])
  })

  it('keeps the longest candidate that fits and falls back to the first', () => {
    expect(longestFit(['a…', 'a b…', 'a b c…'], [10, 20, 30], 25)).toBe('a b…')
    expect(longestFit(['a…', 'a b…'], [40, 50], 25)).toBe('a…')
  })
})
