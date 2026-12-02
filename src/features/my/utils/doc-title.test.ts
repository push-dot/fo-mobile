import { describe, expect, it } from 'vitest'
import { DOC_TITLE_MAX } from '../constants'
import { clipTitle, renamedTitle, savedLength, titleLength, titleOver, typedTitle } from './doc-title'
import { TEST_COPY } from '../__tests__/constants'

describe('doc title', () => {
  it('counts code points, so an emoji is one', () => {
    expect(titleLength(TEST_COPY.resumeEmoji)).toBe(4)
    expect('😀'.length).toBe(2)
  })

  it('clips to 40 code points without splitting a surrogate pair', () => {
    const clipped = clipTitle('😀'.repeat(41))
    expect(titleLength(clipped)).toBe(DOC_TITLE_MAX)
    expect(clipped).toBe('😀'.repeat(40))
  })

  it('saves only a changed, non-empty name', () => {
    expect(renamedTitle(TEST_COPY.moapayResume, TEST_COPY.moapayResumePadded)).toBeNull()
    expect(renamedTitle(TEST_COPY.moapayResume, '   ')).toBeNull()
    expect(renamedTitle(TEST_COPY.moapayResume, TEST_COPY.harulabsDraftPadded)).toBe(TEST_COPY.harulabsDraft)
  })

  it('keeps a name past the cap whole and only lets it shrink', () => {
    const long = TEST_COPY.ga.repeat(57)
    expect(typedTitle(long, long.slice(0, 56))).toBe(long.slice(0, 56))
    expect(typedTitle(long, long + TEST_COPY.na)).toBe(long)
    expect(titleOver(long)).toBe(true)
    expect(titleOver(TEST_COPY.ga.repeat(40))).toBe(false)
  })

  it('counts and caps the same trimmed name', () => {
    const padded = ` ${TEST_COPY.ga.repeat(40)} `
    expect(savedLength(padded)).toBe(40)
    expect(titleOver(padded)).toBe(false)
    expect(savedLength(` ${TEST_COPY.ga.repeat(41)}`)).toBe(41)
    expect(titleOver(` ${TEST_COPY.ga.repeat(41)}`)).toBe(true)
  })

  it('stops typing at the cap for a name under it', () => {
    expect(typedTitle(TEST_COPY.resume, TEST_COPY.ga.repeat(45))).toBe(TEST_COPY.ga.repeat(40))
  })
})
