import type { SourceItem } from '@push/api-client'

export type PickedFile = { uri: string; name: string; mimeType?: string | null; size?: number | null }

export type SourceJobs = Record<string, string | undefined>

export type MySource = SourceItem & { jobId?: string; status?: string }

export type SourceJobRef = { id: string; jobId?: string }
