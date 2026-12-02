import { useSoftPad } from '@/features/auth'
import { queryClient } from '@/providers'
import { QUERY_KEYS } from '@/shared/infrastructure'
import { grantReference } from '../consent-state'
import { longIntro, setBlockedByThem } from '../me'
import type { MockFlag } from '../types'

export const ME_LATE_FLAGS: readonly MockFlag[] = [
  ['no-pad', () => useSoftPad.setState({ shown: false })],
  ['blocked-by-them', () => setBlockedByThem(true)],
  [
    'long-intro',
    () => {
      longIntro()
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.me.profile })
    },
  ],
  ['consent-on', grantReference],
]
