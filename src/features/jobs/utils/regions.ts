import { REMOTE_SIDO, SIDO_ALL_SUFFIX, SIDOS } from '../constants'
import type { Filters, LocationCount, RegionRow } from '../types'
import { sidoOf } from './filters'

export const initialSido = (draft: Filters): string => (draft.location[0] ? sidoOf(draft.location[0]) : SIDOS[0])

export const regionRows = (counts: LocationCount[], sido: string): RegionRow[] => {
  const inSido = counts.filter((d) => sidoOf(d.location) === sido)
  const total = inSido.reduce((n, d) => n + d.count, 0)
  const head = { value: sido, label: sido === REMOTE_SIDO ? REMOTE_SIDO : `${sido}${SIDO_ALL_SUFFIX}`, count: total }
  return [head, ...inSido.filter((d) => d.location !== sido).map((d) => ({ value: d.location, label: d.location.slice(sido.length + 1), count: d.count }))]
}
