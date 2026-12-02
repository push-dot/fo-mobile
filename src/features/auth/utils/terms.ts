import { TERM_DOCUMENTS, TERM_ROWS } from '../constants'
import type { TermKey } from '../types'

export const isTermKey = (key: unknown): key is TermKey => typeof key === 'string' && Object.hasOwn(TERM_DOCUMENTS, key)

export const allTermsChecked = (checked: Record<string, boolean>) => TERM_ROWS.every((row) => checked[row.id])

export const requiredTermsChecked = (checked: Record<string, boolean>) => TERM_ROWS.filter((row) => row.required).every((row) => checked[row.id])

export const uncheckedTerms = () => Object.fromEntries(TERM_ROWS.map((row) => [row.id, false]))

export const toggledAllTerms = (checked: Record<string, boolean>) => Object.fromEntries(TERM_ROWS.map((row) => [row.id, !allTermsChecked(checked)]))

export const hasTermAgreement = (term: TermKey) => TERM_ROWS.some((row) => row.id === term)
