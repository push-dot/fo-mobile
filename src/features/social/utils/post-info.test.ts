import { describe, expect, it } from 'vitest'
import { authorLine, postInfo } from './post-info'
import { TEST_COPY } from '../__tests__/constants'

const now = new Date(2026, 9, 20, 12, 0)

describe('postInfo', () => {
  it('joins author, category, and time', () => {
    expect(
      postInfo(
        {
          author: { id: 'u', displayName: TEST_COPY.leeSubin },
          category: 'career',
          createdAt: new Date(2026, 9, 20, 10, 0).toISOString(),
        },
        now,
      ),
    ).toBe(TEST_COPY.careerAuthorLine)
  })

  it('hides view counts on the feed and shows them on the detail line', () => {
    const post = { category: 'daily' as const, createdAt: new Date(2026, 9, 20, 8, 0).toISOString(), viewCount: 238 }
    expect(authorLine(post, false, now)).toBe(TEST_COPY.dailyLine)
    expect(authorLine(post, true, now)).toBe(TEST_COPY.dailyViewsLine)
  })
})
