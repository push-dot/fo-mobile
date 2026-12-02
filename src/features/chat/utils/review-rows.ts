import { REVIEW_COPY } from '../constants'
import type { ReviewRow } from '../types'

export const isAdded = (row: ReviewRow) => row.sign === '+'

export const changedLabel = (row: ReviewRow) => `${isAdded(row) ? REVIEW_COPY.added : REVIEW_COPY.removed}, ${[...row.parts.map((p) => p.text), row.date].filter(Boolean).join(' ')}`

export const pullsUp = (rows: ReviewRow[], i: number) => rows[i]?.sign === '+' && rows[i - 1]?.sign === '-'

export const partColor = (row: ReviewRow, strong?: boolean) => (strong ? 'acText' : row.sign === '-' ? 't3' : 't1')
