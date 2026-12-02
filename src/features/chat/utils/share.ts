import { ApiError } from '@push/api-client'
import { DOCUMENT_NOT_FINALIZED_CODE, FILE_SHARE_FAILED, FILE_SHARE_NOT_FINALIZED, SHARED_FILE_KINDS } from '../constants'
import type { SharedFile, SharedFileKind } from '../types'

export const pdfName = (name: string) => `${name.replace(/\.(pdf|docx?|hwpx?|txt|md)$/i, '')}.pdf`

export const shareErrorText = (error: unknown) =>
  error instanceof ApiError && error.code === DOCUMENT_NOT_FINALIZED_CODE ? FILE_SHARE_NOT_FINALIZED : FILE_SHARE_FAILED

export const sharedFileKind = (f: SharedFile): SharedFileKind => SHARED_FILE_KINDS.find((k) => k in f) ?? 'documentId'
