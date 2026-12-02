import type { BotContract } from '@push/api-client'
import { DRAFT_V1_MD } from '../bot-scripts/cards'
import { BOT_STATE_COPY as COPY } from '../constants'
import { forgetRun } from '../run-state'
import type { BotPlan, MockBotState, MockMessage } from '../types'
import { DESIGN_ASK, DESIGN_SOURCES, home, homeLimit, homeLong, homeMany, homeOutcome, pushBot, said, seedSchedules } from './fixtures'

export const botState: MockBotState = { fixtures: home(), plan: 'PRO', seq: 0, schedules: seedSchedules() }


export const nextId = (prefix: string) => `${prefix}-${++botState.seq}`

export const setBots = (set: 'home' | 'none' | 'long' | 'outcome' | 'limit' | 'many') => {
  botState.fixtures =
    set === 'many' ? homeMany() : set === 'long' ? homeLong() : set === 'outcome' ? homeOutcome() : set === 'limit' ? homeLimit() : set === 'none' ? [pushBot({ messages: [], readAt: null, unread: true })] : home()
}
export const setBotPlan = (next: BotPlan) => {
  botState.plan = next
}
export const readBot = (id: string) => {
  const f = fixtureOf(id)
  if (f) Object.assign(f, { readAt: 0, unread: undefined })
}
export const muteBot = (id: string) => {
  const f = fixtureOf(id)
  if (f) f.bot.notificationsMuted = true
}
export const allowSites = (id: string) => {
  const f = fixtureOf(id)
  if (!f) return
  f.detail.allowed =
    f.bot.kind === 'push'
      ? [
          { id: 's-1', host: 'careers.moapay.co.kr', at: '2026-11-03T09:00:00+09:00', kind: 'posting' },
          { id: 's-2', host: 'nuricloud.career.greetinghr.com', at: '2026-10-29T09:00:00+09:00', kind: 'posting' },
        ]
      : [
          { id: 's-1', host: 'careers.moapay.co.kr', at: '2026-11-03T09:00:00+09:00', kind: 'posting' },
          { id: 's-2', host: 'moapay.notion.site', at: '2026-11-05T09:00:00+09:00', kind: 'company' },
        ]
}
export const expireCard = () => {
  const f = fixtureOf('b-moa')
  if (!f) return
  f.messages = [said('m-moa-1', 't-moa-2', DESIGN_ASK, 12, 'USER')]
  f.cards = [
    {
      id: 'card-moa-page', turn: 't-moa-2', for: 'confirm', title: COPY.pageCard.title, status: 'PENDING', at: 11, expiresAt: 1,
      summary: COPY.pageCard.summary,
      options: [{ id: 'approve', label: COPY.pageCard.once }, { id: 'approve_always', label: COPY.pageCard.always, desc: COPY.pageCard.alwaysDesc }, { id: 'reject', label: COPY.pageCard.reject }],
    },
  ]
}
export const emptyBot = (id: string) => {
  const f = fixtureOf(id)
  if (!f) return
  Object.assign(f, { messages: [], cards: [], job: null, older: false })
  forgetRun(f.bot.id)
  forgetRun(id)
}
export const seedThread = (id: string, set: 'thread' | 'done' | 'resume' | 'sent') => {
  const f = fixtureOf(id)
  if (!f) return
  if (set === 'resume') {
    Object.assign(f, {
      messages: [
        { id: 'm-resume-user', turn: 't-resume', role: 'USER', text: COPY.resume.ask, at: 5 },
        { id: 'm-resume-bot', turn: 't-resume', role: 'ASSISTANT', text: `${COPY.resume.draftIntro}\n${DRAFT_V1_MD}`, at: 4 },
      ],
      cards: [
        { id: 'card-draft-review', turn: 't-draft', for: 'answer', title: COPY.resume.reviewTitle, status: 'PENDING', at: 60, expiresAt: 50, options: [{ id: 'review', label: COPY.resume.review }, { id: 'stop', label: COPY.resume.stop }] },
        { id: 'card-resume', turn: 't-resume', for: 'answer', title: COPY.resume.continueTitle, status: 'PENDING', at: 4, expiresAt: null, options: [{ id: '0', label: COPY.resume.continue }, { id: '1', label: COPY.resume.restart }], recommended: '0' },
      ],
      job: null,
      older: true,
      readAt: 0,
    })
    return
  }
  const said = (turn: string, role: MockMessage['role'], text: string, at: number, sources?: BotContract.Attachment[]): MockMessage => ({
    id: `m-${turn}-${role}`, turn, role, text, at, ...(sources ? { sources } : {}),
  })
  const longAnswer = COPY.thread.longAnswer
  const answerText =
    set === 'done'
      ? longAnswer
      : COPY.thread.answer
  const answer = said('t-ask', 'ASSISTANT', answerText, 8, DESIGN_SOURCES)
  if (set === 'sent') {
    Object.assign(f, { messages: [said('t-sent', 'ASSISTANT', longAnswer, 8, DESIGN_SOURCES)], cards: [], job: null, readAt: 0 })
    return
  }
  const first = [
    said('t-req', 'ASSISTANT', COPY.thread.requirements, 14),
    said('t-ask', 'USER', COPY.thread.ask, 10),
    answer,
  ]
  Object.assign(f, {
    messages: set === 'thread' ? first : [said('t-ask', 'USER', DESIGN_ASK, 10), answer],
    cards: [],
    job: null,
    older: set === 'thread',
    readAt: 0,
  })
}
export const resetBots = () => {
  setBots('home')
  botState.plan = 'PRO'
  botState.schedules = seedSchedules()
}

export const fixturesNow = () => botState.fixtures
export const recordRun = (address: string, text: string, reply: string, changeId?: string) => {
  const f = fixtureOf(address)
  if (!f) return
  const turn = nextId('t')
  const at = new Date().toISOString()
  f.messages.push({ id: nextId('m'), turn, role: 'USER', text, at }, { id: nextId('m'), turn, role: 'ASSISTANT', text: reply, at, ...(changeId ? { changeId } : {}) })
}

export const fixtureOf = (address: string) => botState.fixtures.find((f) => (address === 'push' ? f.bot.kind === 'push' : f.bot.id === address))
