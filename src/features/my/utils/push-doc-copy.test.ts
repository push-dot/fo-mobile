import { describe, expect, it } from 'vitest'
import { copyBody, copyVersionBody } from '../api/schemas'
import { copyTitle } from './push-doc-copy'
import { TEST_COPY } from '../__tests__/constants'
import { COPY_SUFFIX } from '../constants'

describe('push doc copy', () => {
  it('adds the copy suffix to the title and keeps it inside push-be 300 characters', () => {
    expect(copyTitle(TEST_COPY.serverResume)).toBe(TEST_COPY.serverResumeCopy)
    const long = copyTitle(TEST_COPY.ga.repeat(400))
    expect(Array.from(long)).toHaveLength(300)
    expect(long.endsWith(COPY_SUFFIX)).toBe(true)
  })

  it('copies posting, kind, template and language, with defaults push-be accepts', () => {
    expect(copyBody({ applicationId: 'a1', title: 'x', kind: 'HUB_PROFILE', template: 'MODERN', language: 'en' })).toEqual({
      applicationId: 'a1',
      title: TEST_COPY.xCopy,
      kind: 'HUB_PROFILE',
      template: 'MODERN',
      language: 'en',
    })
    expect(copyBody({ applicationId: 'a1', title: 'x', kind: 'RESUME' })).toMatchObject({ template: 'SIMPLE', language: 'ko' })
  })

  it('sends the version with only the block fields push-be accepts', () => {
    const body = copyVersionBody(3, { content: { type: 'doc' }, blocks: [{ id: 'b1', text: 't', claimStatus: 'OK' } as never, { id: 'b2', text: 'u', evidenceRefs: [] }] })
    expect(body).toEqual({ expectedRevision: 3, content: { type: 'doc' }, blocks: [{ id: 'b1', text: 't' }, { id: 'b2', text: 'u', evidenceRefs: [] }] })
  })
})
