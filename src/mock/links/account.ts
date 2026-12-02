import { setBotPlan } from '../bots'
import { setAccount } from '../chat'
import { fewBookmarks } from '../postings'
import { setMockWebPlan } from '../toggles'
import type { MockFlag } from '../types'

export const ACCOUNT_LATE_FLAGS: readonly MockFlag[] = [
  [
    'few-materials',
    () => {
      setAccount({ few: true })
      fewBookmarks()
    },
  ],
  [
    'plan-ultra',
    () => {
      setAccount({ ultra: true })
      setBotPlan('ULTRA')
      setMockWebPlan('ULTRA')
    },
  ],
  ['credits-out', () => setAccount({ spent: true })],
  ['payments-closed', () => setAccount({ closed: true })],
]
