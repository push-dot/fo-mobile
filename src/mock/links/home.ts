import { unreadDeadline } from '../home'
import { closeMoapay } from '../postings'
import { emptyFeed } from '../social'
import type { MockFlag } from '../types'

export const FEED_FLAGS: readonly MockFlag[] = [['empty-feed', emptyFeed]]

export const HOME_LATE_FLAGS: readonly MockFlag[] = [
  ['unread-deadline', unreadDeadline],
  ['close-moapay', closeMoapay],
]
