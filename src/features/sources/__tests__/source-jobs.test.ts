import { QueryClient } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import type { MutationStub } from './types'

const sources = vi.hoisted(() => ({ list: vi.fn(), upload: vi.fn(), remove: vi.fn() }))
const qc = vi.hoisted(() => ({ current: null as unknown }))
vi.mock('@/shared/infrastructure', () => ({ api: { sources } }))
vi.mock('react', async (orig) => ({ ...(await orig<typeof import('react')>()), useMemo: <T,>(make: () => T) => make() }))
vi.mock('@tanstack/react-query', async (orig) => ({
  ...(await orig<typeof import('@tanstack/react-query')>()),
  useQueryClient: () => qc.current,
  useMutation: (o: MutationStub) => ({
    mutateAsync: async (v: unknown) => {
      const r = await o.mutationFn(v)
      await o.onSuccess(r, v)
      return r
    },
  }),
}))

const { sourcesQuery, useRemoveSource, useUploadSource } = await import('../api/hooks')

const listed = () => sources.list.mockResolvedValue({ data: [{ id: 's1' }, { id: 's2', jobId: 'server' }], page: {} })

describe('source jobs in the query cache', () => {
  it('keeps the uploaded jobId on the listed source across refetches, and forgets it on remove', async () => {
    const client = new QueryClient()
    qc.current = client
    listed()
    sources.upload.mockResolvedValue({ id: 's1', jobId: 'j1' })
    await useUploadSource().mutateAsync({ uri: 'file://a.pdf', name: 'a.pdf' })
    expect((await client.fetchQuery(sourcesQuery)).data.map((s) => s.jobId)).toEqual(['j1', 'server'])
    await client.invalidateQueries({ queryKey: sourcesQuery.queryKey })
    expect((await client.fetchQuery({ ...sourcesQuery, staleTime: 0 })).data[0]?.jobId).toBe('j1')
    sources.remove.mockResolvedValue(undefined)
    await useRemoveSource().mutateAsync('s1')
    expect((await client.fetchQuery({ ...sourcesQuery, staleTime: 0 })).data[0]?.jobId).toBeUndefined()
  })
})
