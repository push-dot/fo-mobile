import { threadCellKind } from '../utils/thread-cell'
import type { ThreadCellProps } from '../types'
import { Item } from './entries'
import RunningLine from './running-line'
import StreamingItem from './streaming-item'
import { RowMotion } from '../hooks'

const ThreadCell = ({ chatId, row, color, live, last, ...callbacks }: ThreadCellProps) => {
  const motion = { key: `${chatId}/${row.id}`, live }
  const kind = threadCellKind(row, last)
  return (
    <RowMotion.Provider value={motion}>
      {row.type === 'running' ? (
        <RunningLine chatId={chatId} color={color} />
      ) : kind === 'streaming' ? (
        <StreamingItem chatId={chatId} row={row} {...callbacks} />
      ) : (
        <Item chatId={chatId} item={row} {...callbacks} />
      )}
    </RowMotion.Provider>
  )
}

export default ThreadCell
