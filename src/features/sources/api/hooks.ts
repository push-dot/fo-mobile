import { queryOptions, useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { SourceJobs, SourceJobRef } from '../types'
import { sourcesApi } from './fetchers'
import { withUploadedJobs } from './schemas'

export const sourceJobsQuery = queryOptions({ queryKey: QUERY_KEYS.me.sourceJobs, queryFn: (): SourceJobs => ({}), staleTime: Infinity, gcTime: Infinity })

export const sourcesQuery = queryOptions({
  queryKey: QUERY_KEYS.me.sources,
  queryFn: async ({ client }) => withUploadedJobs(await sourcesApi.list(), client.getQueryData(sourceJobsQuery.queryKey) ?? {}),
})

const writeJobs = async (qc: QueryClient, update: (jobs: SourceJobs) => SourceJobs) => {
  await qc.ensureQueryData(sourceJobsQuery)
  qc.setQueryData(sourceJobsQuery.queryKey, (jobs) => update(jobs ?? {}))
}

export const useSourceJobs = () => {
  const qc = useQueryClient()
  return useMemo(
    () => ({
      remember: (source: SourceJobRef) => writeJobs(qc, (jobs) => ({ ...jobs, [source.id]: source.jobId })),
      forget: (id: string) =>
        writeJobs(qc, (jobs) => {
          const { [id]: _gone, ...rest } = jobs
          return rest
        }),
    }),
    [qc],
  )
}

export const useUploadSource = () => {
  const jobs = useSourceJobs()
  return useMutation({ mutationFn: sourcesApi.upload, onSuccess: (source) => jobs.remember(source) })
}

export const useRemoveSource = () => {
  const jobs = useSourceJobs()
  return useMutation({ mutationFn: sourcesApi.remove, onSuccess: (_, id) => jobs.forget(id) })
}
