import type { AppliedMark, PostingApplied } from '../types'

export const pushDocApplied = (application: AppliedMark | null, posting: PostingApplied | undefined) =>
  !!application?.appliedAt || !!posting?.applied
