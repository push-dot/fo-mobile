import { describe, expect, it } from 'vitest'
import { filterMentions, insertMention, mentionMaxHeight, mentionQuery } from '../utils/mentions'
import type { MentionGroup } from '../types'
import { MENTION_GROUP_TITLES } from '../constants'
import { MENTIONS_TEXT } from './constants'

const groups: MentionGroup[] = [
  { title: MENTION_GROUP_TITLES.jobs, items: [{ id: 'p', kind: 'job', title: MENTIONS_TEXT.backendKotlinSpring, sub: MENTIONS_TEXT.moapayGangnam }] },
  {
    title: MENTION_GROUP_TITLES.docs,
    items: [
      { id: 'd1', kind: 'doc', title: MENTIONS_TEXT.careerDocx, sub: MENTIONS_TEXT.sep28Size },
      { id: 'd2', kind: 'doc', title: MENTIONS_TEXT.portfolioPdf, sub: MENTIONS_TEXT.aug3 },
    ],
  },
  { title: MENTION_GROUP_TITLES.links, items: [{ id: 'l', kind: 'link', title: MENTIONS_TEXT.calendar, sub: '' }] },
]

describe('mentions', () => {
  it('reads the query after a word-starting @', () => {
    expect(mentionQuery(MENTIONS_TEXT.moaMention)).toBe(MENTIONS_TEXT.moa)
    expect(mentionQuery(MENTIONS_TEXT.thisMention)).toBe('')
    expect(mentionQuery('mail@x')).toBeNull()
    expect(mentionQuery(MENTIONS_TEXT.moaEnd)).toBeNull()
  })

  it('filters by title or sub and hides empty groups', () => {
    const out = filterMentions(groups, MENTIONS_TEXT.moa)
    expect(out.map((g) => g.title)).toEqual([MENTION_GROUP_TITLES.jobs, MENTION_GROUP_TITLES.docs])
    expect(out[1]!.items.map((i) => i.id)).toEqual(['d1'])
  })

  it('keeps the order of the full list while filtering (ChatEmpty: the career doc above the tailored resume)', () => {
    const docs: MentionGroup[] = [
      {
        title: MENTION_GROUP_TITLES.docs,
        items: [
          { id: 'a', kind: 'doc', title: MENTIONS_TEXT.careerDocx, sub: MENTIONS_TEXT.sep28Size },
          { id: 'b', kind: 'doc', title: MENTIONS_TEXT.moapayResumeV2, sub: MENTIONS_TEXT.botMade10MinAgo },
        ],
      },
    ]
    expect(filterMentions(docs, MENTIONS_TEXT.moa)[0]!.items.map((i) => i.id)).toEqual(['a', 'b'])
  })

  it('matches choseong while typing', () => {
    expect(filterMentions(groups, MENTIONS_TEXT.consonants).map((g) => g.title)).toEqual([MENTION_GROUP_TITLES.links])
  })

  it('shows everything for a bare @', () => {
    expect(filterMentions(groups, '')).toHaveLength(3)
  })

  it('inserts the picked title', () => {
    expect(insertMention(MENTIONS_TEXT.lookMoa, MENTIONS_TEXT.careerDocx)).toBe(MENTIONS_TEXT.lookCareerDoc)
  })

  it('fills the space above the composer and shrinks for the keyboard', () => {
    expect(mentionMaxHeight(874, 62, 100)).toBe(551)
    expect(mentionMaxHeight(874, 62, 336)).toBe(315)
    expect(mentionMaxHeight(400, 62, 336)).toBe(160)
  })
})
