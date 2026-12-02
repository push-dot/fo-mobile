import type { SharedSource } from '../types'

export const docShareTarget = (id: string, source: SharedSource | undefined, failed: boolean) =>
  source ? { sourceId: id, name: source.fileName, mimeType: source.mimeType } : failed ? { documentId: id } : null
