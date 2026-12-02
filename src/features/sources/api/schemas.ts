import type { ListEnvelope, SourceItem } from '@push/api-client'
import type { MySource, SourceJobs } from '../types'

export const withUploadedJob = (source: SourceItem, jobs: SourceJobs): MySource => {
  const raw = source as MySource
  return { ...raw, jobId: jobs[source.id] ?? raw.jobId }
}

export const withUploadedJobs = (list: ListEnvelope<SourceItem>, jobs: SourceJobs): ListEnvelope<MySource> => ({
  ...list,
  data: list.data.map((s) => withUploadedJob(s, jobs)),
})
