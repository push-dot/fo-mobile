import { QS_DOC_SOURCE } from '../constants'
import type { QsSources } from '../types'

export const settledSources = (needs: readonly (keyof QsSources)[], got: readonly PromiseSettledResult<unknown>[], optional: boolean): QsSources => {
  const failed = got.filter((r, i): r is PromiseRejectedResult => needs[i] !== QS_DOC_SOURCE && r.status === 'rejected')
  const fetched = optional ? 0 : needs.filter((k) => k !== QS_DOC_SOURCE).length
  if (fetched > 0 && failed.length === fetched) throw failed[0]!.reason
  return Object.fromEntries(needs.map((k, i) => [k, got[i]!.status === 'fulfilled' ? got[i]!.value : undefined]))
}
