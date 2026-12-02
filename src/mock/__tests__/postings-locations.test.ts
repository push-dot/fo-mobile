import { describe, expect, it } from 'vitest'
import { TEST_COPY } from './constants'
import type { TestLocation as Location } from './types'

const locations = async (): Promise<Location[]> => {
  const { mockFetch } = await import('../server')
  await import('../postings')
  const res = await mockFetch('http://x/api/v1/postings/locations')
  return ((await res.json()) as { data: Location[] }).data
}

describe('mock region counts (FilterRegion)', () => {
  it('lists the board\'s eleven Seoul districts in its order', async () => {
    const seoul = (await locations()).filter((d) => d.location.startsWith(`${TEST_COPY.seoul} `))
    expect(seoul.map((d) => `${d.location.slice(3)} ${d.count}`)).toEqual(TEST_COPY.seoulDistricts)
  })

  it('totals Seoul at the board\'s 842', async () => {
    const total = (await locations()).filter((d) => d.location === TEST_COPY.seoul || d.location.startsWith(`${TEST_COPY.seoul} `)).reduce((n, d) => n + d.count, 0)
    expect(total).toBe(842)
  })
})
