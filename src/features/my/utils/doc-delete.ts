import { ApiError } from '@push/api-client'
import type { ConfirmRequest } from '@/shared/dialogs/types'
import { displayName } from '@/shared/utils'
import { CONFLICT_STATUS, DELETE_DOC_COPY, REFERENCED_BY_EVIDENCE, MY_TEXT as T } from '../constants'
import type { DocRef } from '../types'
import { objectParticle } from './korean'

export const deleteDocCopy = (fileName: string) => {
  const name = displayName(fileName)
  return { ...DELETE_DOC_COPY, body: `${name}${objectParticle(name)}${T.deleteDocBody}` }
}

export const referencedByEvidence = (error: unknown) =>
  error instanceof ApiError && error.status === CONFLICT_STATUS && error.details?.reason === REFERENCED_BY_EVIDENCE

export const deleteConfirm = (doc: Pick<DocRef, 'fileName'>, onConfirm: () => void): ConfirmRequest => {
  const { title, body, confirm, cancel } = deleteDocCopy(doc.fileName)
  return { title, body, confirm, cancel, danger: true, onConfirm }
}
