import type { ThreadItemProps } from '../types'
import ThreadFailed from './thread-failed'

const OfferThreadFailed = ({ item, onRetry }: ThreadItemProps<'failed'>) => <ThreadFailed f={item.f} onRetry={() => onRetry(item.f)} />

export default OfferThreadFailed
