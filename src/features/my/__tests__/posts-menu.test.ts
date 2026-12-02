import { describe, expect, it, vi } from 'vitest'
import { TEST_COPY } from './constants'

const { postsMenu, postsTitle } = await import('../utils')

const pick = () => ({ view: vi.fn(), sort: vi.fn() })

describe('postsMenu', () => {
  it('is a view group of the three views and a sort group of the three sorts, each with a check on the current one', () => {
    const menu = postsMenu({ view: 'commented', sort: 'views' }, pick())
    expect(menu.map((s) => [s.title, s.check])).toEqual([
      [TEST_COPY.view, 'trailing'],
      [TEST_COPY.sort, 'trailing'],
    ])
    expect(menu.map((s) => s.actions.map((a) => [a.label, !!a.selected]))).toEqual([
      [
        [TEST_COPY.mine, false],
        [TEST_COPY.commented, true],
        [TEST_COPY.saved, false],
      ],
      [
        [TEST_COPY.latest, false],
        [TEST_COPY.mostViewed, true],
        [TEST_COPY.mostCommented, false],
      ],
    ])
  })

  it('reports the picked view and the picked sort', () => {
    const p = pick()
    const menu = postsMenu({ view: 'mine', sort: 'latest' }, p)
    menu[0]!.actions[2]!.onPress()
    menu[1]!.actions[2]!.onPress()
    expect(p.view).toHaveBeenCalledWith('saved')
    expect(p.sort).toHaveBeenCalledWith('comments')
  })

  it('gives every item a SF Symbol for iOS and a design icon for Android', () => {
    for (const a of postsMenu({ view: 'mine', sort: 'latest' }, pick()).flatMap((s) => s.actions)) {
      expect(a.systemImage).toBeTruthy()
      expect(a.icon).toBeTruthy()
    }
  })
})

describe('postsTitle', () => {
  it('follows the chosen view', () => {
    expect((['mine', 'commented', 'saved'] as const).map(postsTitle)).toEqual([TEST_COPY.mine, TEST_COPY.commented, TEST_COPY.saved])
  })
})
