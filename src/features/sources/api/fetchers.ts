import type { ListEnvelope, SourceItem } from '@push/api-client'
import { api } from '@/shared/infrastructure'
import { SOURCE_DEFAULT_MIME, SOURCE_LIST_LIMIT, SOURCE_LIST_KIND, SOURCE_UPLOAD_KIND } from '../constants'
import type { PickedFile } from '../types'

export const sourcesApi = {
  list: (): Promise<ListEnvelope<SourceItem>> => api.sources.list({ kind: SOURCE_LIST_KIND, limit: SOURCE_LIST_LIMIT }),
  upload: async (file: PickedFile) => {
    const form = new FormData()
    form.append('kind', SOURCE_UPLOAD_KIND)
    form.append('file', { uri: file.uri, name: file.name, type: file.mimeType ?? SOURCE_DEFAULT_MIME, size: file.size ?? 0 } as unknown as Blob)
    return api.sources.upload(form)
  },
  remove: async (id: string) => {
    await api.sources.remove(id)
  },
}
