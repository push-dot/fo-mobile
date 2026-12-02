import { describe, expect, it } from 'vitest'
import { mockFetch } from '../server'
import '../bots'
import '../materials'
import { TEST_COPY } from './constants'
import type { TestMaterialsPage as Page } from './types'

const page = async (path: string) => ((await (await mockFetch(new Request(`http://x/api/v1/${path}`))).json()) as { data: Page }).data

describe('materials of a bot (MaterialsFromProfile)', () => {
  it('lists docs 4 / bookmarks 1 / links 3 for the moapay bot, the first row the motivation draft', async () => {
    const data = await page('materials?bot=b-moa')
    expect(data.counts).toEqual({ doc: 4, bookmark: 1, link: 3 })
    expect(data.sections[0]!.items.map((m) => m.title)).toEqual([TEST_COPY.files.draft, TEST_COPY.files.resume, TEST_COPY.files.careers, TEST_COPY.files.portfolio])
  })

  it('keeps the docs board as drawn: no motivation draft, the interview questions still there', async () => {
    const data = await page('materials?tab=doc&limit=20')
    expect(data.counts.doc).toBe(8)
    const titles = data.sections[0]!.items.map((m) => m.title)
    expect(titles).not.toContain(TEST_COPY.files.draft)
    expect(titles).toContain(TEST_COPY.files.interview)
  })
})
