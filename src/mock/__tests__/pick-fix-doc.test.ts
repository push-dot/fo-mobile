import { describe, expect, it } from 'vitest'
import { pick } from '../bot-scripts/runs'
import { TEST_COPY } from './constants'

describe('pick: fix this document', () => {
  const labelsOf = (r: ReturnType<typeof pick>) => r?.steps.length

  it('plays the read-then-fix run for fix-this-document even with the file name attached', () => {
    const withFile = pick(TEST_COPY.fixDoc, false, TEST_COPY.files.resume2026)
    expect(withFile).toEqual(pick(TEST_COPY.fixDoc, false))
    expect(withFile?.labels).toBeDefined()
  })

  it('still plays the external file run for any other attachment', () => {
    expect(labelsOf(pick(TEST_COPY.lookThis, false, 'a.pdf'))).not.toBe(labelsOf(pick(TEST_COPY.fixDoc, false)))
  })
})
