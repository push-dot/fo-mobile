import { describe, expect, it } from 'vitest'
import { quickStartsFor } from '../utils/quick-start-chips'
import { QUICK_START_CHIPS_TEXT } from './constants'

describe('quickStartsFor', () => {
  it('lists the Push Bot chips in the previous design order, the gap chip opening its own sheet', () => {
    const chips = quickStartsFor('push')
    expect(chips.map((c) => c.label)).toEqual([
      QUICK_START_CHIPS_TEXT.fitToLink, QUICK_START_CHIPS_TEXT.findMatchingJobs, QUICK_START_CHIPS_TEXT.findGaps, QUICK_START_CHIPS_TEXT.viewFit, QUICK_START_CHIPS_TEXT.boost, QUICK_START_CHIPS_TEXT.closingSoon, QUICK_START_CHIPS_TEXT.applicationStatus,
      QUICK_START_CHIPS_TEXT.calendar, QUICK_START_CHIPS_TEXT.polishHub, QUICK_START_CHIPS_TEXT.buildExperience, QUICK_START_CHIPS_TEXT.replyToOffer, QUICK_START_CHIPS_TEXT.coffeeChatProposal, QUICK_START_CHIPS_TEXT.careerPost,
    ])
    expect(chips.find((c) => c.label === QUICK_START_CHIPS_TEXT.findGaps)).toMatchObject({ key: 'gap', icon: 'qs-gap' })
  })

  it('lists the company Bot chips as in ChatBotOnboard: fit, gap, boost, experience', () => {
    const chips = quickStartsFor('company')
    expect(chips.map((c) => c.label)).toEqual([QUICK_START_CHIPS_TEXT.viewFit, QUICK_START_CHIPS_TEXT.findGaps, QUICK_START_CHIPS_TEXT.boost, QUICK_START_CHIPS_TEXT.buildExperience])
    expect(chips[1]).toMatchObject({ key: 'gap', icon: 'qs-gap' })
  })
})
