import { describe, expect, it } from 'vitest'
import type { ApplicationDetail } from '../types'
import { appliedFit } from './applied-fit'
import { TEST_COPY } from '../__tests__/constants'

const stored = (over: Partial<NonNullable<ApplicationDetail['fit']>> = {}): NonNullable<ApplicationDetail['fit']> => ({
  fitScore: 6.9,
  parts: { techStack: 7.5, experienceLink: 7, careerLevel: 8, keyword: 4.5, domain: 5 },
  topGap: TEST_COPY.kafkaGap,
  plan: 'PRO',
  reachable: 8.2,
  documentId: 'd1',
  documentTitle: TEST_COPY.seojunBackendResume,
  ...over,
})

describe('applied job fit card', () => {
  it('draws the stored fit as MyAppliedJob does', () => {
    expect(appliedFit(69, stored())).toEqual({
      score: '6.9',
      parts: [
        { label: TEST_COPY.skillStack, value: '7.5', pct: 75, low: false },
        { label: TEST_COPY.experienceRelevance, value: '7.0', pct: 70, low: false },
        { label: TEST_COPY.keywords, value: '4.5', pct: 45, low: true },
      ],
      weakness: TEST_COPY.kafkaGap,
    })
  })

  it('withholds the parts and the weakness of a FREE fit', () => {
    expect(appliedFit(69, stored({ plan: 'FREE' }))).toEqual({
      score: '6.9',
      parts: [],
      weakness: null,
    })
  })

  it('falls back to the list score until a fit is stored, and draws nothing without either', () => {
    expect(appliedFit(69, undefined)).toEqual({ score: '6.9', parts: [], weakness: null })
    expect(appliedFit(null, undefined)).toBeNull()
    expect(appliedFit(null, stored({ documentTitle: null }))?.score).toBe('6.9')
  })
})
