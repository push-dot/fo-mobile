import { isJobSettled, type QueueJob } from '@push/api-client'
import { FAILED_JOB, SOURCE_FAILED } from '../constants'
import type { IngestState } from '../types'

export const ingestState = (jobId: string | null | undefined, job: Pick<QueueJob, 'status'> | undefined, sourceStatus?: string): IngestState => ({
  reading: !!jobId && (!job || !isJobSettled(job)),
  failed: sourceStatus === SOURCE_FAILED || FAILED_JOB.includes(job?.status ?? ''),
})
