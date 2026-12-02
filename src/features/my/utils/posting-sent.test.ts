import { describe, expect, it } from 'vitest'
import { postingSentLine } from './posting-sent'
import { TEST_COPY } from '../__tests__/constants'

describe('postingSentLine', () => {
  it('names the sender and not the posting, which sits in the card under it (ProposalChat)', () => {
    expect(postingSentLine(TEST_COPY.ohJihyeon)).toBe(TEST_COPY.jihyeonSentPosting)
  })
})
