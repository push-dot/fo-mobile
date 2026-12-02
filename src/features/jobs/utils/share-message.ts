import type { Posting } from '@push/api-client'
import { postingPath } from '@/shared/navigation/routes'

export const postingShareMessage = (webBaseUrl: string, id: string, posting?: Posting | null) =>
  `${posting ? `${posting.company} · ${posting.title}\n` : ''}${posting?.sourceUrl ?? `${webBaseUrl}${postingPath(id)}`}`
