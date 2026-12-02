import { describe, expect, it, vi } from 'vitest'

const post = vi.hoisted(() => vi.fn(async () => ({ data: { documentId: 'doc-1' } })))
vi.mock('@/shared/infrastructure', () => ({ api: new Proxy({}, { get: () => ({}) }), http: { post } }))
vi.mock('@/features/sources', () => ({ sourcesApi: {} }))

const { setDocumentBaseProfile } = await import('./fetchers')

describe('setDocumentBaseProfile', () => {
  it('posts to the base-profile path of the document', async () => {
    await setDocumentBaseProfile('doc-1')
    expect(post).toHaveBeenCalledWith('documents/doc-1/base-profile', { body: {} })
  })
})
