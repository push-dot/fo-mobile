import { describe, expect, it } from 'vitest'
import { DEFAULT_DOC, QS_HUB_PARTS, QS_PROMPT, QUICK_STARTS, WEEK_ASK } from '../constants'
import type { QsInput } from '../types'
import { startQuickStart } from '../utils/quick-start-start'
import { instantRun } from '../utils/quick-start-instant'
import { INTENT_PAYLOAD_TEXT } from './constants'

const DOC = '11111111-1111-1111-1111-111111111111'

const blank = (): QsInput => ({ picked: [], url: '', chips: [], option: false, task: '', custom: '' })

const start = (key: string, patch: Partial<QsInput> = {}) => startQuickStart(QUICK_STARTS.find((q) => q.key === key)!, { ...blank(), ...patch })

const job = { id: 'p', over: INTENT_PAYLOAD_TEXT.moapay, title: INTENT_PAYLOAD_TEXT.backend }

describe('quick start intent payloads', () => {
  it('sends match_posting with the url and only a document id', () => {
    expect(start('link', { url: 'https://moapay.com/jobs/1', doc: INTENT_PAYLOAD_TEXT.resumePdf, documentId: DOC })).toEqual({
      title: INTENT_PAYLOAD_TEXT.moapayFit,
      message: INTENT_PAYLOAD_TEXT.fitResumeToLink,
      intent: 'match_posting',
      context: { documentId: DOC },
    })
    expect(start('link', { url: 'notaurl', doc: INTENT_PAYLOAD_TEXT.resumePdf })).toBeFalsy()
  })

  it('writes the default hub profile with the right particle', () => {
    expect(start('link', { url: 'https://moapay.com/jobs/1', doc: DEFAULT_DOC })?.message).toBe(INTENT_PAYLOAD_TEXT.fitHubToLink)
    expect(start('fit', { picked: [job], doc: DEFAULT_DOC })?.message).toBe(INTENT_PAYLOAD_TEXT.compareFitGaps)
    expect(start('hub', { picked: [{ id: 'headline', title: QS_HUB_PARTS.headline.title }], doc: DEFAULT_DOC })?.message).toBe(INTENT_PAYLOAD_TEXT.polishHeadline)
  })

  it('sends find_postings in the seed sentence, with a document id only when one is picked', () => {
    expect(start('match', { chips: [INTENT_PAYLOAD_TEXT.backend, INTENT_PAYLOAD_TEXT.seoul], option: true })).toEqual({
      title: QS_PROMPT.matchTitle,
      message: INTENT_PAYLOAD_TEXT.findSeoulBackendJobs,
      intent: 'find_postings',
    })
    expect(start('match', { chips: [INTENT_PAYLOAD_TEXT.backend], option: false, documentId: DOC })).toMatchObject({
      intent: 'find_postings',
      message: INTENT_PAYLOAD_TEXT.findBackendJobs,
      context: { documentId: DOC },
    })
  })

  it('sends the resume intents with the picked document id', () => {
    expect(start('fit', { picked: [job], doc: INTENT_PAYLOAD_TEXT.resumePdf, documentId: DOC })).toMatchObject({
      intent: 'fit',
      message: INTENT_PAYLOAD_TEXT.compareFitGaps,
      context: { documentId: DOC },
    })
    expect(start('gap', { picked: [job], doc: INTENT_PAYLOAD_TEXT.resumePdf, documentId: DOC })).toMatchObject({
      intent: 'gaps',
      message: INTENT_PAYLOAD_TEXT.findProfileGaps,
      context: { documentId: DOC },
    })
    expect(start('boost', { picked: [job], doc: INTENT_PAYLOAD_TEXT.resumePdf, documentId: DOC })).toMatchObject({
      intent: 'boost',
      context: { documentId: DOC },
    })
    const made = start('exp', { custom: INTENT_PAYLOAD_TEXT.kafkaOps })
    expect(made).toMatchObject({
      intent: 'experience',
      message: INTENT_PAYLOAD_TEXT.planKafkaProject,
    })
    expect(made?.context).toBeUndefined()
  })

  it('asks the calendar for the task chip the user picked', () => {
    expect(start('calendar', { task: INTENT_PAYLOAD_TEXT.weeklyReviewTitle, picked: [] })).toMatchObject({ title: WEEK_ASK.title, message: INTENT_PAYLOAD_TEXT.weeklyReview })
    expect(start('calendar', { task: INTENT_PAYLOAD_TEXT.addDeadlinesTitle, picked: [job] })).toMatchObject({ title: INTENT_PAYLOAD_TEXT.addDeadlinesTitle, message: INTENT_PAYLOAD_TEXT.addDeadlines })
    expect(start('calendar', { task: INTENT_PAYLOAD_TEXT.scheduleMeetingsTitle, picked: [job] })).toMatchObject({ title: INTENT_PAYLOAD_TEXT.scheduleMeetingsTitle, message: INTENT_PAYLOAD_TEXT.scheduleMeetings })
    expect(start('calendar', { task: INTENT_PAYLOAD_TEXT.prepRemindersTitle, picked: [job] })).toMatchObject({ title: INTENT_PAYLOAD_TEXT.prepRemindersTitle, message: INTENT_PAYLOAD_TEXT.prepReminders })
  })

  it('sends each tool intent in the seed sentence and no extra context keys', () => {
    expect(start('status', { picked: [job] })).toMatchObject({
      intent: 'applications',
      message: INTENT_PAYLOAD_TEXT.moapayApplicationStatus,
    })
    expect(start('calendar', { task: INTENT_PAYLOAD_TEXT.weeklyReviewTitle, picked: [job] })).toMatchObject({
      intent: 'calendar',
      message: INTENT_PAYLOAD_TEXT.weeklyReviewOne,
    })
    expect(start('hub', { doc: INTENT_PAYLOAD_TEXT.resumePdf, documentId: DOC, picked: [{ id: 'h', title: QS_HUB_PARTS.headline.title }, { id: 's', title: QS_HUB_PARTS.intro.title }] })).toEqual({
      title: INTENT_PAYLOAD_TEXT.polishHub,
      message: INTENT_PAYLOAD_TEXT.polishHeadlineIntro,
      intent: 'hub_profile',
      context: { documentId: DOC },
    })
    expect(start('reply', { picked: [{ id: 'o', title: INTENT_PAYLOAD_TEXT.ohJihyeon, body: INTENT_PAYLOAD_TEXT.coffeeChatOffer }] })).toMatchObject({
      intent: 'offer_reply',
      message: INTENT_PAYLOAD_TEXT.replyToOffer,
    })
    expect(start('coffee', { picked: [{ id: 'f', title: INTENT_PAYLOAD_TEXT.leeHaeun }] })).toMatchObject({
      intent: 'coffee_chat',
      message: INTENT_PAYLOAD_TEXT.coffeeChatProposal,
    })
    expect(start('post', { custom: INTENT_PAYLOAD_TEXT.p95Story })).toMatchObject({
      intent: 'career_post',
      message: INTENT_PAYLOAD_TEXT.p95StoryDraft,
    })
  })

  it('opens gap and fit in their own sheets, each with the copy of its board (QsGap, QsFit)', () => {
    const gap = QUICK_STARTS.find((q) => q.key === 'gap')!
    const fit = QUICK_STARTS.find((q) => q.key === 'fit')!
    expect(gap).toMatchObject({ openList: true, label: INTENT_PAYLOAD_TEXT.findGaps, title: INTENT_PAYLOAD_TEXT.whichPostingToCompare, description: INTENT_PAYLOAD_TEXT.compareRequirements, action: INTENT_PAYLOAD_TEXT.findGaps, listLabel: INTENT_PAYLOAD_TEXT.posting, readsHub: true })
    expect(fit!.openList).toBe(true)
    expect(fit).toMatchObject({ label: INTENT_PAYLOAD_TEXT.viewFit, title: INTENT_PAYLOAD_TEXT.whichPostingToCompare, description: INTENT_PAYLOAD_TEXT.fitThenBoost, listLabel: INTENT_PAYLOAD_TEXT.posting, readsHub: true })
    expect(fit.docLabel).toBeUndefined()
    expect(gap.docLabel).toBeUndefined()
  })

  it('sends the closing-soon digest straight into the chat, with no sheet', () => {
    const deadline = QUICK_STARTS.find((q) => q.key === 'deadline')!
    expect(deadline.instant).toBe(true)
    expect(instantRun('deadline')).toEqual({
      title: INTENT_PAYLOAD_TEXT.closingSoon,
      message: QS_PROMPT.deadlineAsk,
      intent: 'deadline_postings',
    })
    expect(instantRun('fit')).toBeNull()
  })
})
