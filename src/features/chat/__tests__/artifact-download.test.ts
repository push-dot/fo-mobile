import { describe, expect, it } from 'vitest'
import { cacheName } from '../utils/cache-name'
import { ARTIFACT_DOWNLOAD_TEXT } from './constants'

describe('cacheName', () => {
  it('keeps cache file names inside the cache directory', () => {
    expect(cacheName(ARTIFACT_DOWNLOAD_TEXT.finalResumePath)).toBe(ARTIFACT_DOWNLOAD_TEXT.finalResumeSafeName)
    expect(cacheName('')).toBe('artifact')
    expect(cacheName('05_final_resume.pdf')).toBe('05_final_resume.pdf')
    for (const dots of ['.', '..', '...', '/', '..%2F']) expect(cacheName(dots)).not.toMatch(/^\.*$|\//)
    expect(cacheName('..')).toBe('artifact')
  })
})
