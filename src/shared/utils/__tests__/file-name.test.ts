import { describe, expect, it } from 'vitest'
import { displayName, extensionOf } from '../file-name'
import { TEST_COPY } from './constants'

describe('displayName', () => {
  it.each([
    [TEST_COPY.resumeFullPdf, TEST_COPY.resumeFull],
    [TEST_COPY.careerDocx, TEST_COPY.careerDoc],
    [TEST_COPY.resumeFinalPdf, TEST_COPY.resumeFinal],
    [TEST_COPY.applicationHwpx, TEST_COPY.application],
    [TEST_COPY.photoJpeg, TEST_COPY.photo],
  ])('drops the extension of %s', (name, shown) => expect(displayName(name)).toBe(shown))

  it.each([TEST_COPY.portfolioVersion, TEST_COPY.moapay, 'a.b.c', '.pdf', ''])('keeps %s', (name) => expect(displayName(name)).toBe(name))
})

describe('extensionOf', () => {
  it('returns what displayName drops', () => {
    expect(extensionOf(TEST_COPY.resumePdf)).toBe('.pdf')
    expect(extensionOf(TEST_COPY.moapay)).toBe('')
  })
})
