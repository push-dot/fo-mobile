import { MOCK_REVIEW_DOC_LINES } from '../constants'
import type { MockStreamHunk } from '../types'

export const PROFILE_REVIEW_HUNKS: MockStreamHunk[] = MOCK_REVIEW_DOC_LINES.map((h, i) => ({ line: i + 1, ...h }))

export const PROFILE_REVIEW_COUNTS = {
  added: PROFILE_REVIEW_HUNKS.filter((h) => h.sign === '+').length,
  removed: PROFILE_REVIEW_HUNKS.filter((h) => h.sign === '-').length,
}
