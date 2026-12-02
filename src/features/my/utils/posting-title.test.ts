import { describe, expect, it } from 'vitest'
import { postingTitleLines } from './posting-title'
import { TEST_COPY } from '../__tests__/constants'

describe('postingTitleLines', () => {
  it('puts a trailing parenthetical on its own line', () => {
    expect(postingTitleLines(TEST_COPY.backendEngineerKotlin)).toEqual([TEST_COPY.backendEngineer, '(Kotlin·Spring)'])
  })

  it('keeps a title without a parenthetical on one line', () => {
    expect(postingTitleLines(TEST_COPY.frontendDeveloper)).toEqual([TEST_COPY.frontendDeveloper])
  })

  it('keeps a leading parenthetical attached', () => {
    expect(postingTitleLines(TEST_COPY.moapayDeveloper)).toEqual([TEST_COPY.moapayDeveloper])
  })
})
