import { expect, it } from 'vitest'
import { TEST_COPY } from './constants'

const get = async (path: string) => {
  await import('../index')
  const { mockFetch } = await import('../server')
  const res = await mockFetch(`http://x/api/v1/${path}`)
  return { status: res.status, body: (await res.json()) as { data: any } }
}

it('serves the job and profile detail calls the native bars make', async () => {
  expect((await get('postings/p1')).body.data).toMatchObject({ company: TEST_COPY.moapay, bookmarked: true, applied: false })
  expect((await get('profiles/u2')).body.data).toMatchObject({ displayName: TEST_COPY.haeun, following: false })
  expect((await get('profiles/me')).body.data).toMatchObject({ displayName: TEST_COPY.seojun, userId: 'dev' })
})

it('follows the people the follow list shows, and keeps the board copy of the first offer row', async () => {
  await get('me/follows')
  expect((await get('profiles/u2')).body.data.following).toBe(true)
  const row = (await get('me/offers?box=received')).body.data[0]
  expect(row.message).toMatch(new RegExp(`^${TEST_COPY.o1Row}`))
  expect((await get('me/offers/o1')).body.data.message).toMatch(new RegExp(`^${TEST_COPY.o1Detail}`))
})

it('draws the pado posting unmarked in the lists but in the bookmark list', async () => {
  expect((await get('postings/p2')).body.data.bookmarked).toBe(false)
  expect((await get('me/bookmarks')).body.data.map((p: { id: string }) => p.id)).toEqual(['p1', 'p7', 'p8', 'p2'])
})

it('lists only the sender company postings, with the short chip title, for the offer sheet', async () => {
  const list = (await get('companies/me/postings?limit=10')).body.data as { company: string; title: string }[]
  expect(list.length).toBeGreaterThan(0)
  expect(list.every((p) => p.company === TEST_COPY.moapay)).toBe(true)
  expect(list[0]!.title).toBe(TEST_COPY.backendEngineer)
})
