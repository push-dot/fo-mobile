import type { AppNotification } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { NOTIFICATION_GROUPS } from '../constants'

vi.mock('@/features/bots', () => ({}))

const { countUnread, hasUnread, notificationRows } = await import('../utils')

const now = new Date(2026, 11, 2, 12)
const at = (daysAgo: number) => new Date(2026, 11, 2 - daysAgo, 9).toISOString()
const n = (id: string, daysAgo: number, readAt: string | null = null) => ({ id, createdAt: at(daysAgo), readAt }) as AppNotification

describe('notification rows', () => {
  it('groups by day with a header per non-empty group, the first header flush', () => {
    const rows = notificationRows([n('a', 0), n('b', 3), n('c', 10)], now)
    expect(rows.map((r) => r.key)).toEqual([`h:${NOTIFICATION_GROUPS[0]}`, 'a', `h:${NOTIFICATION_GROUPS[1]}`, 'b', `h:${NOTIFICATION_GROUPS[2]}`, 'c'])
    expect(rows.filter((r) => r.type === 'header').map((r) => r.type === 'header' && r.first)).toEqual([true, false, false])
    expect(notificationRows([n('b', 3)], now)[0]).toMatchObject({ key: `h:${NOTIFICATION_GROUPS[1]}`, first: true })
  })

  it('counts unread notifications', () => {
    const list = [n('a', 0), n('b', 1, '2026-12-01'), n('c', 2)]
    expect(hasUnread(list)).toBe(true)
    expect(countUnread({ data: list, page: { nextCursor: null, hasMore: false } })).toBe(2)
    expect(countUnread(undefined)).toBe(0)
  })
})
