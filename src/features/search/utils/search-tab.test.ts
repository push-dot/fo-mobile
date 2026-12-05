import { describe, expect, it } from 'vitest'
import { TABS } from '../constants'
import { chipCount } from './search-tab'
import { TEST_COPY } from '../__tests__/constants'

describe('TABS', () => {
  it('counts people in the person unit and the rest in the item unit', () => {
    expect(TABS.map((t) => t.amount(''))).toEqual(TEST_COPY.tabUnits)
  })
})

const loaded = (total?: number) => ({ data: { pages: [{ page: { total } }] }, isPlaceholderData: false })

describe('chipCount', () => {
  it('shows the server count for a tab that was never opened', () => {
    expect(chipCount({ isPlaceholderData: false }, 8)).toBe(8)
  })

  it('shows the open list total over the server count, so the chip and the header agree', () => {
    expect(chipCount(loaded(24), 25)).toBe(24)
  })

  it('ignores a list kept from the previous query', () => {
    expect(chipCount({ ...loaded(13), isPlaceholderData: true }, 3)).toBe(3)
    expect(chipCount({ ...loaded(13), isPlaceholderData: true }, undefined)).toBeUndefined()
  })

  it('falls back to the server count when the list has no total', () => {
    expect(chipCount(loaded(undefined), 13)).toBe(13)
  })

  it('shows no count when neither is known', () => {
    expect(chipCount({ isPlaceholderData: false }, undefined)).toBeUndefined()
  })
})
