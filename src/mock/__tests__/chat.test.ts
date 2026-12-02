import { describe, expect, it, vi } from 'vitest'
import type { ChatEvent, Step } from '@/features/chat'
import { applyEvent, emptyChat } from '@/features/chat/utils/reducer'
import { mapEvent } from '@/features/chat/api/schemas'
import { mockFetch } from '../server'
import '../bots'
import { setAccount } from '../chat'
import { CHAT_MOCK_TEXT } from './constants'
import type { Surface } from './types'

vi.mock('@/features/my', () => ({}))

const call = async (method: string, path: string, body?: unknown) => {
  const res = await mockFetch(new Request(`http://x/api/v1/${path}`, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: { 'Content-Type': 'application/json' } }))
  return (await res.json()) as { data: unknown }
}
const steps = async (conversationId: string, extra: object) => (await call('POST', 'chat/runs', { conversationId, ...extra })).data as Step[]
const run = async (conversationId: string, extra: object) => (await steps(conversationId, extra)).flatMap((s) => mapEvent(s.frame))
const answer = (conversationId: string, approvalId: string, optionId: string) => run(conversationId, { resolve: { approvalId, optionId } })
const types = (events: ChatEvent[]) => events.map((e) => e.type)
const surfaces = (events: ChatEvent[]) => events.filter((e): e is Surface => e.type === 'surface')
const kinds = (events: ChatEvent[]) => surfaces(events).map((e) => e.kind)
const asks = (events: ChatEvent[], id: string) => surfaces(events).some((e) => e.id === id)
const component = (e: Surface | undefined, type: string) => {
  const update = e?.messages.find((m) => 'updateComponents' in m)
  return update && 'updateComponents' in update ? update.updateComponents.components.find((c) => c.component === type) : undefined
}

describe('chat mock', () => {
  it('draws the materials-to-import board: four rows with the first two on, and the keep-original-tone option first and on', async () => {
    const events = await run('t-ph0', { text: 'ph0-input' })
    const card = surfaces(events).find((e) => e.id === 'ph0-input')
    expect(component(card, 'PushChoice')).toMatchObject({ answer: 'submit', questions: [{ id: 'targets' }, { id: 'materials' }, { id: 'tone' }] })
  })

  it('lists the bookmarks and recent postings in the find-gaps sheet like the view-fit sheet', async () => {
    const gap = (await call('GET', 'chat/quick-starts/gap')).data as { segments: string[]; items: { over?: string }[] }
    const fit = (await call('GET', 'chat/quick-starts/fit')).data
    expect(gap).toEqual(fit)
    expect(gap.items.some((i) => i.over === CHAT_MOCK_TEXT.moapay)).toBe(true)
  })

  it('starts fix-with-Bot by reading the file, with no todo yet', async () => {
    const events = await run('t-fixdoc', { text: CHAT_MOCK_TEXT.fixDoc })
    expect(types(events).slice(0, 2)).toEqual(['status', 'tool'])
    expect(kinds(events)).not.toContain('todo')
  })

  it('runs a tour token instead of the generic reply', async () => {
    const events = await run('t-free', { text: 'ph1-free' })
    expect(component(surfaces(events).find((e) => e.kind === 'fit'), 'PushFit')).toMatchObject({ locked: true })
  })

  it('draws the blueprints alone, with no failed check before them, for the ChatPh2XBlueprints shot', async () => {
    for (const text of ['ph2x-blueprints', CHAT_MOCK_TEXT.showBlueprint]) {
      const events = await run(`t-bp-${text}`, { text })
      expect(kinds(events)).toContain('plan')
      expect(events.some((e) => e.type === 'notice')).toBe(false)
      expect(asks(events, 'ph2x-bp')).toBe(true)
    }
  })

  it('fails the first bottleneck-level pick and passes the second', async () => {
    await run('t-verify', { text: 'ph2x' })
    await answer('t-verify', 'ph2x-approach', '0')
    const first = await answer('t-verify', 'ph2x-level', '1')
    const second = await answer('t-verify', 'ph2x-verify', '0')
    expect(asks(first, 'ph2x-verify')).toBe(true)
    expect(kinds(second)).toContain('plan')
  })

  it('draws the failed check of the first bottleneck-level pick as a red line under the user line (ChatVerifyFail)', async () => {
    const events = await run('t-verify-notice', { text: 'verify-fail' })
    expect(events.find((e) => e.type === 'notice')).toMatchObject({ notice: { kind: 'failed', text: CHAT_MOCK_TEXT.verifyFailed } })
  })

  it('names the tool card in a waiting status right before it, as push-be does (ChatBotStatusApprove)', async () => {
    const events = await run('t-approve-stamp', { text: 'st-approve' })
    const at = events.findIndex((e) => e.type === 'surface' && e.id === 'st-approve')
    expect(events[at - 1]).toEqual({ type: 'wait', surfaceId: 'st-approve' })
    expect(component(events[at] as Surface, 'PushChoice')).toMatchObject({ questions: [{ choices: [{ id: 'approve' }, { id: 'approve_always' }, { id: 'reject' }] }] })
  })

  it('plays a run1 token for one natural line only, then the normal route', async () => {
    setAccount({ run: 'ext-done', once: true })
    const first = await run('t-once', { text: CHAT_MOCK_TEXT.improveResume })
    expect(kinds(first)).toContain('result')
    const second = await run('t-once-2', { text: CHAT_MOCK_TEXT.applyNow })
    expect(kinds(second)).not.toContain('result')
    expect(asks(second, 'apply')).toBe(true)
  })

  it('maps quick-start intents to their scenario', async () => {
    const boost = await run('t-boost', { text: CHAT_MOCK_TEXT.raiseScore, intent: 'boost' })
    expect(asks(boost, 'ph3-boost')).toBe(true)
  })

  it('answers the closing-soon postings summary in the chat as a list of bullets and to-dos, with no card', async () => {
    const events = await run('t-deadline', { text: CHAT_MOCK_TEXT.deadlineAsk, intent: 'deadline_postings' })
    const text = events.filter((e) => e.type === 'token').map((e) => e.text).join('\n')
    expect(text).toContain(CHAT_MOCK_TEXT.deadlineBullet)
    expect(text).toContain(CHAT_MOCK_TEXT.deadlineTodo)
    expect(surfaces(events)).toHaveLength(0)
    expect(events.at(-1)).toMatchObject({ type: 'done' })
  })

  it('jumps to the quality check without the boost card and applies the recommended fixes without asking; the design is the next turn', async () => {
    const events = await run('t-quality', { text: CHAT_MOCK_TEXT.toQualityCheck })
    expect(kinds(events)).not.toContain('fit')
    expect(events.some((e) => e.type === 'token' && e.text.includes(CHAT_MOCK_TEXT.appliedFixes))).toBe(true)
    expect(surfaces(events)).toHaveLength(0)
    expect(events.at(-1)).toMatchObject({ type: 'done' })
    const design = await run('t-design', { text: CHAT_MOCK_TEXT.applyTwoThenDesign })
    const sentences = design.filter((e) => e.type === 'token').map((e) => e.text)
    expect(sentences).toEqual([CHAT_MOCK_TEXT.pickTemplate, CHAT_MOCK_TEXT.pickDesign])
    expect(component(surfaces(design).find((e) => e.id === 'ph4-design'), 'PushChoice')).toMatchObject({ answer: 'submit', submit: { labels: { MODERN: CHAT_MOCK_TEXT.makeModern } } })
  })

  it('selects the medium constraint in the bottleneck-level gate', async () => {
    const events = await run('t-level', { text: 'ph2x' })
    const gate = surfaces(await answer('t-level', 'ph2x-approach', '0')).find((e) => e.id === 'ph2x-level')
    expect(events).not.toHaveLength(0)
    expect(component(gate, 'PushChoice')).toMatchObject({ questions: [{ choices: [{ label: CHAT_MOCK_TEXT.lightConstraint }, { label: CHAT_MOCK_TEXT.mediumConstraint, recommended: true }, {}, {}] }] })
  })

  it('jumps to one phase in a fresh conversation, under the typed user line alone', async () => {
    expect(kinds(await run('t-ph2', { text: CHAT_MOCK_TEXT.fitAndFix }))).toContain('plan')
    const verify = await run('t-vf', { text: CHAT_MOCK_TEXT.withMediumConstraint })
    expect(verify).toContainEqual(expect.objectContaining({ type: 'tool', state: 'err' }))
    expect(asks(verify, 'ph2x-verify')).toBe(true)
  })

  it('holds the writing state with the draft card, while the run to the boost gate has no draft card', async () => {
    const writing = await steps('t-write', { text: CHAT_MOCK_TEXT.yesWrite })
    const paper = writing.findIndex((st) => st.frame.type === 'a2ui' && st.frame.kind === 'paper')
    expect(paper).toBeGreaterThan(-1)
    expect(writing[paper + 1]!.wait).toBeGreaterThan(30_000)
    await run('t-draft', { text: 'ph2' })
    const review = await answer('t-draft', 'ph2', '0')
    expect(kinds(review)).not.toContain('paper')
    expect(types(review)).not.toContain('file')
    expect(asks(review, 'ph3-review')).toBe(false)
    expect(asks(review, 'ph3-boost')).toBe(true)
  })

  it('draws the result boards as the result card alone, with no gate to answer, and the failed save with save-again only', async () => {
    for (const text of ['profile-result', 'ext-ok', 'ext-fail']) {
      const events = await run(`t-result-${text}`, { text })
      expect(types(events)).toEqual(['surface', 'done'])
      expect(kinds(events)).toEqual(['result'])
    }
    const failed = surfaces(await run('t-result-fail-2', { text: 'ext-fail' }))[0]
    expect(component(failed, 'PushDocument')).toMatchObject({ status: 'failed', actions: [{ id: 'retry_save' }] })
  })

  it('numbers a new run in a seeded conversation after its stored frames, also once its restored card is closed', async () => {
    expect(await steps('c-dotori', { resolve: { approvalId: 'ph3-review', optionId: 'review' } })).toEqual([])
    const frames = await steps('c-dotori', { text: CHAT_MOCK_TEXT.continueReview })
    expect(Math.min(...frames.map((s) => s.frame.seq ?? 0))).toBeGreaterThan(2)
  })

  it('restores a deleted link with its fit count and date, and restores a live link as is', async () => {
    const ids = async () => ((await call('GET', 'me/links')).data as { id: string }[]).map((l) => l.id)
    const before = ((await call('GET', 'me/links')).data as { id: string }[]).find((l) => l.id === 'l1')
    expect((await mockFetch(new Request('http://x/api/v1/me/links/l1', { method: 'DELETE' }))).status).toBe(204)
    expect(await ids()).not.toContain('l1')
    expect((await call('POST', 'me/links/l1/restore')).data).toEqual(before)
    expect(await ids()).toContain('l1')
    expect((await call('POST', 'me/links/l1/restore')).data).toEqual(before)
  })

  it('holds the working line well past the 8s dwell for the Android tour token', async () => {
    const wait = async (text: string) => {
      const frames = await steps(`t-hold-${text}`, { text })
      const at = frames.findIndex((s) => s.frame.type === 'tool' && s.frame.name.endsWith('-fit') && s.frame.state === 'run')
      return frames[at + 1]!.wait
    }
    expect(await wait('tailor hold')).toBeGreaterThan(30_000)
    expect(await wait('tailor resume')).toBeLessThan(10_000)
  })

  it('serves an ULTRA account, and one with every credit spent that answers runs with the usage card error', async () => {
    expect((await call('GET', 'chat/account')).data).toMatchObject({ plan: 'PRO' })
    setAccount({ ultra: true })
    expect((await call('GET', 'chat/account')).data).toMatchObject({ plan: 'ULTRA', credits: { used: 12_800, total: 20_000 } })
    setAccount({ spent: true })
    expect((await call('GET', 'chat/account')).data).toMatchObject({ plan: 'ULTRA', credits: { used: 20_000, total: 20_000 } })
    const events = await run('t-spent', { text: CHAT_MOCK_TEXT.careerDocToo })
    expect(events).toMatchObject([{ type: 'error', code: 'INSUFFICIENT_CREDITS' }])
    setAccount({ ultra: false, spent: false })
    expect(kinds(await run('t-spent', { text: 'ph1-free' }))).toContain('fit')
  })

  it('payments-closed answers paymentsEnabled false and leaves it out otherwise', async () => {
    expect((await call('GET', 'chat/account')).data).not.toHaveProperty('paymentsEnabled')
    setAccount({ closed: true })
    expect((await call('GET', 'chat/account')).data).toMatchObject({ paymentsEnabled: false })
    setAccount({ closed: false })
    expect((await call('GET', 'chat/account')).data).not.toHaveProperty('paymentsEnabled')
  })

  it('draws ChatStates.4 in one conversation: file card, apply record, then QUEUE_BUSY with a 12s wait', async () => {
    const file = await run('t-states', { text: 'states-file' })
    expect(kinds(file)).toEqual(['result'])
    const applied = await run('t-states', { text: 'states-apply' })
    expect(applied).toContainEqual(expect.objectContaining({ type: 'token', text: CHAT_MOCK_TEXT.appliedLink }))
    expect(await run('t-states', { text: CHAT_MOCK_TEXT.fitDotori })).toContainEqual(
      expect.objectContaining({ type: 'error', code: 'QUEUE_BUSY', text: CHAT_MOCK_TEXT.tooManyRequests }),
    )
  })

  it('draws the finished task lines above the to-do card on the done boards', async () => {
    const order = async (text: string) => (await run(`t-${text}`, { text })).flatMap((e) => (e.type === 'tool' ? ['tool'] : e.type === 'surface' && e.kind === 'todo' ? ['todo'] : []))
    expect(await order('ext-done')).toEqual(['tool', 'tool', 'todo'])
    expect(await order('profile-done')).toEqual(['tool', 'todo'])
    expect(types(await run('t-profile-done-2', { text: 'profile-done' }))).not.toContain('wait')
  })

  it('stacks two results of one document in one conversation, each below its own message', async () => {
    const id = 't-twice'
    let state = emptyChat
    for (const n of [1, 2]) {
      state = applyEvent(state, { type: 'user', id: `u${n}`, text: CHAT_MOCK_TEXT.fixProfile })
      for (const e of await run(id, { text: 'profile-done' })) state = applyEvent(state, e)
    }
    const at = (type: string) => state.items.flatMap((it, i) => (it.type === type || (it.type === 'surface' && it.kind === type) ? [i] : []))
    const users = at('user')
    const results = at('result')
    expect(results).toHaveLength(2)
    expect([...users, ...results].sort((a, b) => a - b)).toEqual([users[0], results[0], users[1], results[1]])
  })

  it('plays a chat token for any text when a run: switch is set, until reset', async () => {
    setAccount({ run: 'err-unavailable' })
    expect(await run('t-switch', { text: CHAT_MOCK_TEXT.fixMoapayResume })).toMatchObject([{ type: 'error', code: 'NOT_CONFIGURED' }])
    setAccount({ run: undefined })
    expect(kinds(await run('t-switch-off', { text: CHAT_MOCK_TEXT.fixMoapayResume }))).toContain('todo')
  })

  it('keeps one status verb while the interrupted run resumes', async () => {
    await run('t-int', { text: 'tailor hold' })
    const events = await run('t-int', { text: 'wait also write cover letter', interrupted: true })
    const verbs = events.flatMap((e) => (e.type === 'status' ? [e.verbs] : []))
    expect(verbs.flat()).toContain(CHAT_MOCK_TEXT.refitting)
    expect(verbs.flat()).not.toContain(CHAT_MOCK_TEXT.comparing)
  })

  it('serves two bookmarks-worth of documents and one link on the few-materials account', async () => {
    setAccount({ few: true })
    expect(((await call('GET', 'chat/docs')).data as { id: string }[]).map((d) => d.id)).toEqual(['d2', 'd4'])
    expect((await call('GET', 'me/links')).data).toHaveLength(1)
    setAccount({ few: false })
    expect((await call('GET', 'chat/docs')).data).toHaveLength(4)
  })
})

describe('clear chat', () => {
  const stale = (events: ChatEvent[]) => events.some((e) => e.type === 'token' && e.text.includes(CHAT_MOCK_TEXT.callAgain))

  it('forgets the open card, so the next token runs its script', async () => {
    await run('push', { text: 'ph0-start' })
    expect(stale(await run('push', { text: 'profile-done' }))).toBe(true)
    await run('push', { text: 'ph0-start' })
    await mockFetch(new Request('http://x/api/v1/bots/push/transcript', { method: 'DELETE' }))
    expect(stale(await run('push', { text: 'profile-done' }))).toBe(false)
  })
})
