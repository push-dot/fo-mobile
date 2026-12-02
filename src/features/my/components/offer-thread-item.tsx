import type { ComponentType } from 'react'
import type { ThreadItemComponents, ThreadItemProps } from '../types'
import OfferThreadEmpty from './offer-thread-empty'
import OfferThreadFailed from './offer-thread-failed'
import OfferThreadMsg from './offer-thread-msg'
import OfferThreadPending from './offer-thread-pending'
import OfferThreadPosted from './offer-thread-posted'

const ITEMS: ThreadItemComponents = {
  msg: OfferThreadMsg,
  posted: OfferThreadPosted,
  empty: OfferThreadEmpty,
  pending: OfferThreadPending,
  failed: OfferThreadFailed,
}

const OfferThreadItem = (props: ThreadItemProps) => {
  const Item = ITEMS[props.item.kind] as ComponentType<ThreadItemProps>
  return <Item {...props} />
}

export default OfferThreadItem
