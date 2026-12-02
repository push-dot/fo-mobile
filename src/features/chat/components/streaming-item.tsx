import { useLiveItem } from '../hooks'
import type { StreamingItemProps } from '../types'
import { Item } from './entries'

const StreamingItem = ({ chatId, row, ...rest }: StreamingItemProps) => {
  const live = useLiveItem(chatId, row.id) ?? row
  return <Item chatId={chatId} item={live} {...rest} />
}

export default StreamingItem
