import type { Posting } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { QUICK_STARTS } from '../constants'
import { startQuickStart } from '../utils/quick-start-start'
import { quickStartFrom } from '../api/schemas'
import { BOOST_TEXT } from './constants'

vi.mock('@/features/my', async () => {
  const { MY_MOCK } = await import('./constants')
  return { dday: () => MY_MOCK.dday, stageSolid: (stage: string) => MY_MOCK.solidStages.includes(stage) }
})

const input = { url: '', chips: [] as string[], option: false, task: '', custom: '' }

describe('boost quick start', () => {
  it('sends intent boost only when a doc and a posting are picked', () => {
    const qs = QUICK_STARTS.find((q) => q.key === 'boost')
    expect(qs).toMatchObject({
      label: BOOST_TEXT.boost,
      title: BOOST_TEXT.whichDocToBoost,
      description: BOOST_TEXT.maxFiveRounds,
      action: BOOST_TEXT.startBoost,
      docLabel: BOOST_TEXT.docToBoost,
      listLabel: BOOST_TEXT.posting,
    })
    expect(startQuickStart(qs!, { ...input, picked: [], doc: BOOST_TEXT.resumePdf })).toBeFalsy()
    expect(startQuickStart(qs!, { ...input, picked: [{ id: 'p', over: BOOST_TEXT.moapay, title: BOOST_TEXT.backend }], doc: undefined })).toBeFalsy()
    expect(startQuickStart(qs!, { ...input, picked: [{ id: 'p', over: BOOST_TEXT.moapay, title: BOOST_TEXT.backend }], doc: BOOST_TEXT.resumePdf })).toEqual({
      title: BOOST_TEXT.moapayBoost,
      message: BOOST_TEXT.moapayBoostPrompt,
      intent: 'boost',
    })
  })

  it('fills the posting list from bookmarks', () => {
    const bookmarks = [{ id: 'a', company: BOOST_TEXT.moapay, title: BOOST_TEXT.backend, location: BOOST_TEXT.seoul, deadline: null }] as Posting[]
    const data = quickStartFrom('boost', { bookmarks, doc: BOOST_TEXT.resumePdf }, new Date())
    expect(data.doc).toBe(BOOST_TEXT.resumePdf)
    expect(data.items.map((i) => [i.id, i.over, i.selected])).toEqual([['a', BOOST_TEXT.moapay, true]])
  })
})
