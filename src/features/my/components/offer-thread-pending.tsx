import type { ThreadItemProps } from '../types'
import ThreadBubble from './thread-bubble'

const OfferThreadPending = ({ item }: ThreadItemProps<'pending'>) => <ThreadBubble body={item.body} mine faded />

export default OfferThreadPending
