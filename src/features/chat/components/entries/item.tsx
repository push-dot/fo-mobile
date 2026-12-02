import type { ReactNode } from 'react'
import type { ItemProps, ItemViews } from '../../types'
import { failedToolText } from '../../utils/entries'
import BotText from './bot'
import ErrorEntry from './error-entry'
import ErrorLine from './error-line'
import FileCard from './file-card'
import Notice from './notice'
import SurfaceRow from './surface-row'
import UserBubble from './user'

const VIEWS: ItemViews = {
  user: ({ item }) => <UserBubble item={item} />,
  agentText: ({ item }) => <BotText item={item} />,
  notice: ({ item }) => <Notice id={item.id} notice={item.notice} />,
  tool: ({ item }) => {
    const text = failedToolText(item)
    return text ? <ErrorLine id={item.id} text={text} /> : null
  },
  think: () => null,
  surface: ({ chatId, item, onLocal }) => <SurfaceRow chatId={chatId} item={item} onLocal={onLocal} />,
  file: ({ item }) => <FileCard item={item} />,
  worked: () => null,
  error: ({ item, onReadOff }) => <ErrorEntry item={item} onReadOff={onReadOff} />,
}

const Item = (props: ItemProps) => (VIEWS[props.item.type] as (p: ItemProps) => ReactNode)(props)

export default Item
