import { beforeAll, describe, expect, it } from 'vitest'
import { TEST_COPY } from './constants'
import type { TestListed as Listed } from './types'

const fetchJson = async <T>(path: string, init?: RequestInit) => {
  const { mockFetch } = await import('../server')
  return (await (await mockFetch(`http://x/api/v1/${path}`, init)).json()) as T
}

describe('mock data drawn on the design boards', () => {
  beforeAll(async () => {
    await import('../postings')
    await import('../home')
  })

  it('reports the board totals for the filters the boards draw', async () => {
    expect((await fetchJson<Listed>('postings')).page.total).toBe(1284)
    expect((await fetchJson<Listed>('postings?careerYears=4-6&limit=1')).page.total).toBe(386)
    expect((await fetchJson<Listed>('postings?employmentType=full_time&limit=1')).page.total).toBe(1021)
  })

  it('keeps the real count for other filters', async () => {
    const list = await fetchJson<Listed>('postings?category=dev&limit=50')
    expect(list.page.total).toBe(list.data.length)
  })

  it('shows the long titles only in the home latest postings section', async () => {
    const home = await fetchJson<Listed>('postings?sort=latest&limit=10')
    expect(home.data[0]?.title).toBe(TEST_COPY.latestTitle)
    const list = await fetchJson<Listed>('postings?sort=latest&limit=20')
    expect(list.data[0]?.title).toBe(TEST_COPY.listTitle)
  })

  it('orders closing-soon like the board', async () => {
    const list = await fetchJson<Listed>('postings?sort=deadline&deadlineWithin=7')
    expect(list.data.map((p) => p.id).slice(0, 4)).toEqual(['p2', 'p3', 'p5', 'p6'])
  })

  it('searches the board query with the board totals and row order', async () => {
    const found = await fetchJson<Listed>(`search?q=${TEST_COPY.backend}&type=postings`)
    expect(found.page.total).toBe(24)
    expect(found.data.map((p) => p.id)).toEqual(['p1', 'p9', 'p10', 'p3', 'p11', 'p12'])
    expect(found.data[3]?.title).toBe(TEST_COPY.boardTitle)
    const people = await fetchJson<Listed>(`search?q=${TEST_COPY.backend}&type=people`)
    expect(people.page.total).toBe(8)
    expect(people.data).toHaveLength(4)
    expect((await fetchJson<Listed>(`search?q=${TEST_COPY.backend}&type=posts`)).data).toHaveLength(4)
    expect((await fetchJson<Listed>(`search?q=${TEST_COPY.noHit}&type=postings`)).page.total).toBe(0)
  })

  it('counts every search tab without opening it, with the same totals the tabs report', async () => {
    const counts = (q: string) => fetchJson<{ data: Record<'postings' | 'people' | 'posts', number> }>(`search/counts?q=${encodeURIComponent(q)}`)
    expect((await counts(TEST_COPY.backend)).data).toEqual({ postings: 24, people: 8, posts: 13 })
    const q = TEST_COPY.initials
    const totals = await Promise.all(
      (['postings', 'people', 'posts'] as const).map(async (type) => [type, (await fetchJson<Listed>(`search?q=${q}&type=${type}`)).page.total]),
    )
    expect((await counts(q)).data).toEqual(Object.fromEntries(totals))
    expect(Object.values((await counts(q)).data).some((n) => n > 0)).toBe(true)
  })

  it('has three unread notifications', async () => {
    const list = await fetchJson<{ data: { readAt: string | null }[] }>('me/notifications')
    expect(list.data.filter((n) => !n.readAt)).toHaveLength(3)
  })

  it('lets the phone code pick the outcome', async () => {
    const verify = (code: string) =>
      fetchJson<{ error?: { code: string; details?: unknown }; data?: { accessToken: string; created: boolean } }>('auth/phone/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: '+821012345678', code }),
      })
    expect((await verify('482111')).error?.code).toBe('PHONE_CODE_INVALID')
    expect((await verify('482222')).error?.code).toBe('PHONE_CODE_EXPIRED')
    expect((await verify('482333')).error?.code).toBe('RATE_LIMITED')
    expect((await verify('482666')).data).toMatchObject({ created: false, accessToken: expect.any(String) })
    expect((await verify('482915')).data).toMatchObject({ created: true, accessToken: expect.any(String) })
  })

  it('leaves no today notifications after read-all', async () => {
    const { mockFetch } = await import('../server')
    await mockFetch('http://x/api/v1/me/notifications/read', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ all: true }) })
    const list = await fetchJson<{ data: { id: string }[] }>('me/notifications')
    expect(list.data.map((n) => n.id)).toEqual(['n5', 'n6', 'n7', 'n8'])
  })
})
