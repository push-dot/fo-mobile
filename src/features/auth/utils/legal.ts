import { LEGAL_OPERATOR, legalEffectiveLabel, type LegalDocument } from '@push/shared'
import { OPERATOR_DOCUMENTS, OPERATOR_PREFIX } from '../constants'

export const legalSubtitle = (document: LegalDocument) =>
  OPERATOR_DOCUMENTS.includes(document.key) && LEGAL_OPERATOR.kind === 'individual'
    ? `${legalEffectiveLabel(document)}${OPERATOR_PREFIX}${LEGAL_OPERATOR.displayName}`
    : legalEffectiveLabel(document)

export const tableCell = (columns: readonly string[], column: number, value: string) => {
  const labels = columns.slice(1)
  return labels.length > 1 ? `${labels[column]}: ${value}` : value
}
