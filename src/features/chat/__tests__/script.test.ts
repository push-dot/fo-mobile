import { describe, expect, it, vi } from 'vitest'
import '@/mock/chat'
import { mockFetch } from '@/mock/server'
import { applyEvent, emptyChat } from '../utils/reducer'
import { mapEvent } from '../api/schemas'
import { choicesOf, componentOf, dataModel } from '../utils/surface'
import type { ChatState, Step, SurfaceItem } from '../types'
import type { DataOf, TextRow, TitledQuestion } from './types'
import { HEADER_MENU } from '../constants'
import { SCRIPT_TEXT } from './constants'

vi.mock('@/features/my', () => ({}))

const run = async (body: object): Promise<Step[]> => {
  const res = await mockFetch('http://x/api/v1/chat/runs', { method: 'POST', body: JSON.stringify(body) })
  return ((await res.json()) as DataOf<Step[]>).data
}
const play = (s: ChatState, steps: Step[]) =>
  steps.flatMap((st) => mapEvent(st.frame)).reduce((acc, e) => applyEvent(acc, e), applyEvent(s, { type: 'start', at: 0 }))
const answer = (conversationId: string, approvalId: string, optionId: string) => run({ conversationId, text: optionId, resolve: { approvalId, optionId } })
const reply = async (s: ChatState, conversationId: string, approvalId: string, optionId: string) =>
  play(applyEvent(s, { type: 'answer', surfaceId: approvalId, picked: [optionId] }), await answer(conversationId, approvalId, optionId))
const surfaces = (s: ChatState) => s.items.filter((i): i is SurfaceItem => i.type === 'surface')
const waitingCard = (s: ChatState) => surfaces(s).find((i) => i.id === s.waiting)
const choiceLabels = (s: ChatState) => {
  const card = waitingCard(s)
  return card ? choicesOf(card).map((c) => c.label) : []
}
const question = (s: ChatState) => {
  const card = waitingCard(s)
  return (componentOf(card!, 'PushChoice')?.questions as TitledQuestion[])[0]?.title
}
const todoLabels = (s: ChatState) => {
  const todo = surfaces(s).findLast((i) => i.kind === 'todo')
  return todo ? (dataModel(todo).items as TextRow[]).map((i) => i.text) : []
}
const reachFit = async (id: string) => {
  let s = play(emptyChat, await run({ conversationId: id, text: SCRIPT_TEXT.makeResume }))
  s = await reply(s, id, 'ph0', '0')
  s = await reply(s, id, 'ph0-input', 'submit')
  return reply(s, id, 'ph0-start', '0')
}

describe('scripted runs (mock)', () => {
  it('tailor: works, asks, then finishes on approval', async () => {
    let s = play(emptyChat, await run({ conversationId: 't1', text: SCRIPT_TEXT.fitMoapayResume }))
    expect(s.waiting).toBe('tailor-apply')
    expect(componentOf(waitingCard(s)!, 'PushDiff')).toMatchObject({
      title: SCRIPT_TEXT.diffSummary,
      documentId: 'd1',
      lines: expect.arrayContaining([{ sign: '+', text: SCRIPT_TEXT.apiRedesign }, { sign: '-', text: SCRIPT_TEXT.paymentAndSettlement }]),
    })
    s = await reply(s, 't1', 'tailor-apply', 'apply')
    expect(dataModel(surfaces(s).find((i) => i.id === 'tailor-apply')!)).toMatchObject({ open: false, picked: ['apply'] })
    expect(todoLabels(s)).toEqual([
      SCRIPT_TEXT.readProfile,
      SCRIPT_TEXT.summarizeRequirements,
      SCRIPT_TEXT.fitScore,
      SCRIPT_TEXT.editCareer,
      SCRIPT_TEXT.saveToProfile,
    ])
    expect(componentOf(surfaces(s).find((i) => i.kind === 'result')!, 'PushDocument')).toMatchObject({
      status: 'done',
      title: SCRIPT_TEXT.savedToProfile,
      name: SCRIPT_TEXT.kimSeojunBackend,
      meta: SCRIPT_TEXT.profileJustEdited,
      documentId: 'd1',
      actions: [{ id: 'view', label: HEADER_MENU.profile.label }],
    })
    expect(s.waiting).toBeNull()
    expect(s.items.some((i) => i.type === 'worked')).toBe(true)
    expect(JSON.stringify(s.items)).not.toContain(SCRIPT_TEXT.asPdf)
  }, 10_000)

  it('an uploaded file ends on the file card and the make-Push-profile action', async () => {
    const s = play(emptyChat, await run({ conversationId: 'up1', text: SCRIPT_TEXT.fitToFile, attachment: SCRIPT_TEXT.kimSeojunMoapayPdf }))
    expect(todoLabels(s).at(-1)).toBe(SCRIPT_TEXT.makeProfile)
    const result = surfaces(s).find((i) => i.kind === 'result')!
    expect(componentOf(result, 'PushDocument')).toMatchObject({ status: 'done', actions: expect.arrayContaining([expect.objectContaining({ id: 'convert' })]) })
    expect(s.items.some((i) => i.type === 'worked')).toBe(true)
  }, 10_000)

  it('failing run ends in the what-next choice', async () => {
    const s = play(emptyChat, await run({ conversationId: 't2', text: SCRIPT_TEXT.failTest }))
    expect(s.items.find((i) => i.type === 'tool' && i.state === 'err')).toMatchObject({ error: expect.stringContaining(SCRIPT_TEXT.login) })
    expect(s.waiting).toBe('fail-choice')
  }, 10_000)

  it('prevention asks for several categories', async () => {
    let s = play(emptyChat, await run({ conversationId: 'p1', text: SCRIPT_TEXT.makeResume }))
    s = await reply(s, 'p1', 'ph0', '1')
    s = await reply(s, 'p1', 'ph2x-approach', '1')
    expect(s.waiting).toBe('ph2x-prevent')
    expect(componentOf(waitingCard(s)!, 'PushChoice')).toMatchObject({ questions: [expect.objectContaining({ multiple: true })] })
  }, 10_000)

  it('fit check, feedback only, then the feedback card', async () => {
    let s = await reachFit('fit1')
    expect(question(s)).toBe(SCRIPT_TEXT.fitToPostingAsk)
    expect(choiceLabels(s)).toEqual([SCRIPT_TEXT.fix, SCRIPT_TEXT.feedbackOnly, SCRIPT_TEXT.scoreOnly])
    s = await reply(s, 'fit1', 'ph1-fit', '1')
    expect(s.items.filter((i) => i.type === 'agentText').at(-1)).toMatchObject({
      text: SCRIPT_TEXT.fixPointsIntro,
    })
    expect(componentOf(surfaces(s).find((i) => i.kind === 'plan')!, 'PushPlan')).toMatchObject({
      title: SCRIPT_TEXT.fixPoints,
      rows: [expect.objectContaining({ tag: SCRIPT_TEXT.achievement, label: SCRIPT_TEXT.noNumbers }), expect.objectContaining({ tag: SCRIPT_TEXT.domain, label: SCRIPT_TEXT.weakDomain })],
    })
    expect(question(s)).toBe(SCRIPT_TEXT.applyFeedbackAsk)
    expect(choiceLabels(s)).toEqual([SCRIPT_TEXT.apply, SCRIPT_TEXT.keepAsIs, SCRIPT_TEXT.stop])
    s = await reply(s, 'fit1', 'feedback', '1')
    expect(s.waiting).toBeNull()
    expect(s.items.filter((i) => i.type === 'agentText').at(-1)).toMatchObject({ text: SCRIPT_TEXT.callAgain })
  }, 10_000)

  it('an in-progress document asks to continue', async () => {
    let s = play(emptyChat, await run({ conversationId: 'c-dotori', text: SCRIPT_TEXT.continueReview }))
    expect(question(s)).toBe(SCRIPT_TEXT.continueWritingAsk)
    expect(choiceLabels(s)).toEqual([SCRIPT_TEXT.continueWriting, SCRIPT_TEXT.startOver])
    s = await reply(s, 'c-dotori', 'start-document', '0')
    expect(s.waiting).toBeNull()
    expect(s.items.filter((i) => i.type === 'agentText').at(-1)).toMatchObject({ text: SCRIPT_TEXT.resumeFromStop })
  }, 10_000)

  it('the running company bot asks to continue too', async () => {
    const s = play(emptyChat, await run({ conversationId: 'b-dotori', text: SCRIPT_TEXT.newResume }))
    expect(question(s)).toBe(SCRIPT_TEXT.continueWritingAsk)
  }, 10_000)

  it('talking after stop resumes with the added to-do', async () => {
    await run({ conversationId: 't3', text: SCRIPT_TEXT.fitToPostingRequest })
    const steps = await run({ conversationId: 't3', text: SCRIPT_TEXT.coverLetterToo, interrupted: true })
    const s = play(emptyChat, steps)
    expect(todoLabels(s)).toContain(SCRIPT_TEXT.coverLetterDraft)
  }, 10_000)
})
