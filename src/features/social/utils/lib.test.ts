import { describe, expect, it } from 'vitest'
import { givenName, TIME_AGO, timeAgo } from '@/shared/utils'
import { postShareMessage, threadComments } from '.'
import { WEB_BASE_URL } from '@/shared/infrastructure/config'
import { TEST_COPY } from '../__tests__/constants'

const now = new Date(2026, 9, 20, 12, 0)
const ago = (ms: number) => new Date(now.getTime() - ms).toISOString()

describe('timeAgo', () => {
  it('formats recent times', () => {
    expect(timeAgo(ago(10_000), now)).toBe(TIME_AGO.now)
    expect(timeAgo(ago(5 * 60_000), now)).toBe(TEST_COPY.fiveMinutesAgo)
    expect(timeAgo(ago(2 * 3600_000), now)).toBe(TEST_COPY.twoHoursAgo)
    expect(timeAgo(ago(30 * 3600_000), now)).toBe(TIME_AGO.yesterday)
    expect(timeAgo(ago(3 * 86400_000), now)).toBe(TEST_COPY.threeDaysAgo)
  })
  it('falls back to dates', () => {
    expect(timeAgo(new Date(2026, 9, 2).toISOString(), now)).toBe(TEST_COPY.octoberSecond)
    expect(timeAgo(new Date(2025, 2, 1).toISOString(), now)).toBe('2025. 3. 1.')
  })
  it('treats future times as now', () => {
    expect(timeAgo(ago(-60_000), now)).toBe(TIME_AGO.now)
  })
})

describe('threadComments', () => {
  const u = { id: 'u', displayName: 'x' }
  const c = (id: string, parentId?: string) => ({ id, parentId, author: u, body: '', createdAt: '' })
  it('puts replies under their parent', () => {
    const out = threadComments([c('a'), c('b'), c('r1', 'a'), c('r2', 'zz')])
    expect(out.map((x) => [x.id, x.reply])).toEqual([['a', false], ['r1', true], ['b', false], ['r2', true]])
  })
})

it('postShareMessage puts the title above the post URL', () => {
  expect(postShareMessage(WEB_BASE_URL, 'p1', { title: TEST_COPY.title })).toBe(`${TEST_COPY.title}\n${WEB_BASE_URL}/posts/p1`)
})

it('postShareMessage without a post is the URL', () => {
  expect(postShareMessage(WEB_BASE_URL, 'p1')).toBe(`${WEB_BASE_URL}/posts/p1`)
})

it('givenName', () => {
  expect(givenName(TEST_COPY.leeSubin)).toBe(TEST_COPY.subin)
  expect(givenName('Alex')).toBe('Al')
})
