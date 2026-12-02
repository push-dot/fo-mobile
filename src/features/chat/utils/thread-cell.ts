import type { ThreadCellKind, ThreadRow } from '../types'

export const threadCellKind = (row: ThreadRow, last: boolean): ThreadCellKind =>
  row.type === 'running' ? 'running' : last && row.type === 'agentText' ? 'streaming' : 'item'
