import type { BotContract } from '@push/api-client'
import { BOT_FIXTURE_COPY, BOT_STATUS_COPY } from '../constants'
import type { BotFixture, MockCompany, MockMessage, MockSchedule, When } from '../types'

const { text: T, names: N, postings: P, limit: LIMIT, cards: CARD, options: OPTION, statuses: STATUS } = BOT_FIXTURE_COPY

const DAY_MIN = 24 * 60

export const pushBot = (over: Partial<BotFixture> = {}): BotFixture => ({
  bot: { id: 'b-push', kind: 'push', displayName: 'Push Bot', companyName: '', color: null, postingId: null, notificationsMuted: false, revision: 1, createdAt: '2026-09-01T00:00:00Z' },
  detail: { posting: null, fit: null, materialCount: 23 },
  readAt: 2 * DAY_MIN,
  messages: [
    { id: 'm-push-1', turn: 't-push-1', role: 'USER', text: T['m-push-1'], at: DAY_MIN + 1 },
    { id: 'm-push-2', turn: 't-push-1', role: 'ASSISTANT', text: T['m-push-2'], at: DAY_MIN },
  ],
  cards: [],
  job: null,
  ...over,
})

export const company = (c: MockCompany, over: Partial<BotFixture>): BotFixture => ({
  bot: {
    id: c.id, kind: 'company', displayName: c.name, companyName: c.companyName ?? c.name, color: c.color, postingId: c.postingId,
    notificationsMuted: false, revision: 1, createdAt: c.createdAt ?? '2026-09-15T00:00:00Z',
  },
  detail: { posting: null, fit: null, materialCount: 8 },
  readAt: null,
  messages: [],
  cards: [],
  job: null,
  ...over,
})

export const said = (id: string, turn: string, text: string, at: When, role: MockMessage['role'] = 'ASSISTANT'): MockMessage => ({ id, turn, role, text, at })

const MOA_POSTING = { id: 'p1', title: P['p1'], deadlineIn: 11, closed: false }

export const home = (): BotFixture[] => [
  pushBot(),
  company(
    { id: 'b-moa', name: N['b-moa'], color: 'teal', postingId: 'p1' },
    {
      detail: { posting: MOA_POSTING, fit: { score: 8.1 }, materialCount: 8 },
      readAt: 30,
      messages: [said('m-moa-1', 't-moa-2', T['m-moa-1'], 12, 'USER')],
      cards: [
        {
          id: 'card-moa-edit', turn: 't-moa-2', for: 'confirm', title: CARD['card-moa-edit'], status: 'PENDING', at: 10, expiresAt: null,
          options: [{ id: 'approve', label: OPTION.apply }, { id: 'reject', label: OPTION.keep }],
        },
      ],
    },
  ),
  company(
    { id: 'b-dotori', name: N['b-dotori'], color: 'amber', postingId: 'p3' },
    {
      detail: { posting: { id: 'p3', title: P['p3'], deadlineIn: 3, closed: false }, fit: { score: 7.2 }, materialCount: 5 },
      readAt: 60,
      messages: [
        { ...said('m-dotori-1', 't-dotori-1', T['m-dotori-1'], 61), snippet: T['m-dotori-1:snippet'] },
        said('m-dotori-2', 't-dotori-2', T['m-dotori-2'], 60, 'USER'),
      ],
      job: { turn: 't-dotori-2', at: 60, status: 'RUNNING', statuses: [{ phase: 'queued', text: BOT_STATUS_COPY.queued }, { phase: 'thinking', text: BOT_STATUS_COPY.thinking }, { phase: 'working', text: STATUS.fixingCareers }] },
    },
  ),
  company(
    { id: 'b-pado', name: N['b-pado'], color: 'sky', postingId: 'p14' },
    {
      detail: { posting: { id: 'p14', title: P['p14'], deadlineIn: null, closed: false }, fit: null, materialCount: 2 },
      readAt: 0,
      messages: [said('m-pado-1', 't-pado-1', T['m-pado-1'], 0, 'USER')],
      job: {
        turn: 't-pado-1', at: 0, status: 'RUNNING',
        statuses: [{ phase: 'queued', text: BOT_STATUS_COPY.queued }, { phase: 'working', text: STATUS.readingPosting }, { phase: 'thinking', text: BOT_STATUS_COPY.thinking }],
      },
    },
  ),
  company(
    { id: 'b-nuri', name: N['b-nuri'], color: 'pink', postingId: 'p9' },
    {
      detail: { posting: { id: 'p9', title: P['p9'], deadlineIn: null, closed: false }, fit: { score: 7.4 }, materialCount: 8 },
      readAt: 2 * DAY_MIN,
      messages: [
        said('m-nuri-1', 't-nuri-1', T['m-nuri-1'], DAY_MIN + 30, 'USER'),
        said('m-nuri-2', 't-nuri-1', T['m-nuri-2'], DAY_MIN + 20),
      ],
    },
  ),
  company(
    { id: 'b-hanbit', name: N['b-hanbit'], color: 'coral', postingId: null },
    {
      readAt: '2026-10-28T06:00:00Z',
      messages: [said('m-hanbit-1', 't-hanbit-1', T['m-hanbit-1'], '2026-10-28T05:00:00Z')],
    },
  ),
  company(
    { id: 'b-sodam', name: N['b-sodam'], color: 'green', postingId: null },
    {
      readAt: '2026-10-24T06:00:00Z',
      messages: [said('m-sodam-1', 't-sodam-1', T['m-sodam-1'], '2026-10-24T05:00:00Z')],
    },
  ),
]

const OUTCOME_ASK = CARD.outcome

export const homeOutcome = (): BotFixture[] => {
  const [push, ...rest] = home()
  const moa = rest.find((f) => f.bot.id === 'b-moa')!
  const dotori = rest.find((f) => f.bot.id === 'b-dotori')!
  moa.messages = [said('m-moa-1', 't-moa-2', OUTCOME_ASK, 10)]
  moa.cards = [{ ...moa.cards[0]!, id: 'card-moa-out', title: OUTCOME_ASK, at: 10, expiresAt: 1 }]
  moa.readAt = 5
  dotori.job = null
  dotori.failedAt = 60
  return [push!, ...rest]
}

export const homeLong = (): BotFixture[] => [
  pushBot(),
  company(
    { id: 'b-nuri', name: N['b-nuri:long'], color: 'pink', postingId: 'p9' },
    {
      detail: { posting: { id: 'p9', title: P['p9'], deadlineIn: null, closed: false }, fit: { score: 7.4 }, materialCount: 8 },
      readAt: 60,
      messages: [said('m-nuri-l1', 't-nuri-l1', T['m-nuri-l1'], 60, 'USER')],
      job: {
        turn: 't-nuri-l1', at: 60, status: 'RUNNING',
        statuses: [{ phase: 'working', text: STATUS.longRewrite }],
      },
    },
  ),
  company(
    { id: 'b-hanbit', name: N['b-hanbit:long'], color: 'coral', postingId: null },
    {
      readAt: 30,
      messages: [said('m-hanbit-l1', 't-hanbit-l1', T['m-hanbit-l1'], 12, 'USER')],
      cards: [
        {
          id: 'card-hanbit-pick', turn: 't-hanbit-l1', for: 'answer', status: 'PENDING', at: 10, expiresAt: null,
          title: CARD['card-hanbit-pick'],
          options: [{ id: 'product', label: OPTION.product }, { id: 'data', label: OPTION.data }],
        },
      ],
    },
  ),
  company(
    { id: 'b-moa', name: N['b-moa:long'], color: 'teal', postingId: 'p1' },
    {
      detail: { posting: MOA_POSTING, fit: { score: 8.1 }, materialCount: 8 },
      readAt: 2 * DAY_MIN,
      messages: [said('m-moa-l1', 't-moa-l1', T['m-moa-l1'], DAY_MIN + 10)],
    },
  ),
  home()[3]!,
  company(
    { id: 'b-sodam', name: N['b-sodam:long'], color: 'green', postingId: null },
    {
      readAt: '2025-12-03T06:00:00Z',
      messages: [said('m-sodam-l1', 't-sodam-l1', T['m-sodam-l1'], '2025-12-03T05:00:00Z')],
    },
  ),
]

export const homeLimit = (): BotFixture[] => {
  const made = (id: string, name: string, color: BotContract.BotColor, title: string, at: When): BotFixture =>
    company(
      { id, name, color, postingId: `p-${id}` },
      {
        detail: { posting: { id: `p-${id}`, title, deadlineIn: null, closed: false }, fit: null, materialCount: 0 },
        readAt: 0,
        messages: [said(`m-${id}-1`, `t-${id}-1`, T.limit, at)],
      },
    )
  return [
    pushBot(),
    made('b-moa', LIMIT['b-moa'].name, 'teal', LIMIT['b-moa'].title, DAY_MIN + 10),
    made('b-nuri', LIMIT['b-nuri'].name, 'pink', LIMIT['b-nuri'].title, DAY_MIN + 30),
    made('b-hanbit', LIMIT['b-hanbit'].name, 'coral', LIMIT['b-hanbit'].title, '2026-10-28T05:00:00Z'),
  ]
}

export const homeMany = (): BotFixture[] => [
  ...home(),
  company(
    { id: 'b-bluesky', name: N['b-bluesky'], color: 'blue', postingId: null },
    { readAt: '2026-10-20T05:00:00Z', messages: [said('m-bluesky-1', 't-bluesky-1', T['m-bluesky-1'], '2026-10-20T05:00:00Z')] },
  ),
  company(
    { id: 'b-viola', name: N['b-viola'], color: 'violet', postingId: null },
    { readAt: '2026-10-19T05:00:00Z', messages: [said('m-viola-1', 't-viola-1', T['m-viola-1'], '2026-10-19T05:00:00Z')] },
  ),
  company(
    { id: 'b-redwood', name: N['b-redwood'], color: 'red', postingId: null },
    { readAt: '2026-10-18T05:00:00Z', messages: [said('m-redwood-1', 't-redwood-1', T['m-redwood-1'], '2026-10-18T05:00:00Z')] },
  ),
  company(
    { id: 'b-amber', name: N['b-amber'], color: 'amber', postingId: null },
    { readAt: '2026-10-17T05:00:00Z', messages: [said('m-amber-1', 't-amber-1', T['m-amber-1'], '2026-10-17T05:00:00Z')] },
  ),
  company(
    { id: 'b-brown', name: N['b-brown'], color: 'brown', postingId: null },
    { readAt: '2026-10-16T05:00:00Z', messages: [said('m-brown-1', 't-brown-1', T['m-brown-1'], '2026-10-16T05:00:00Z')] },
  ),
  company(
    { id: 'b-gray', name: N['b-gray'], color: 'gray', postingId: null },
    { readAt: '2026-10-15T05:00:00Z', messages: [said('m-gray-1', 't-gray-1', T['m-gray-1'], '2026-10-15T05:00:00Z')] },
  ),
  company(
    { id: 'b-teal2', name: N['b-teal2'], color: 'teal', postingId: null },
    { readAt: '2026-10-14T05:00:00Z', messages: [said('m-teal2-1', 't-teal2-1', T['m-teal2-1'], '2026-10-14T05:00:00Z')] },
  ),
  company(
    { id: 'b-sky2', name: N['b-sky2'], color: 'sky', postingId: null },
    { readAt: '2026-10-13T05:00:00Z', messages: [said('m-sky2-1', 't-sky2-1', T['m-sky2-1'], '2026-10-13T05:00:00Z')] },
  ),
]

export const BOT_LIMITS: BotContract.BotLimit['table'] = { FREE: 3, PRO: 20, ULTRA: null }

export const DESIGN_ASK = BOT_FIXTURE_COPY.designAsk

export const DESIGN_SOURCES: BotContract.Attachment[] = [
  { kind: 'posting', id: 'p1', title: BOT_FIXTURE_COPY.sources.posting },
  { kind: 'document', id: 'd1', title: BOT_FIXTURE_COPY.sources.document },
]

export const SCHEDULE_LIMIT = 5

export const KST = 9 * 3_600_000

export const CADENCES: readonly BotContract.BotScheduleCadence[] = ['DAILY', 'WEEKDAYS', 'WEEKLY']

export const seedSchedules = (): MockSchedule[] => [
  { id: 'sch-1', botId: 'b-push', prompt: BOT_FIXTURE_COPY.schedules['sch-1'], cadence: 'DAILY', hour: 9, weekday: null, enabled: true, lastRunAt: '2026-11-25T00:00:00Z', lastError: null },
  { id: 'sch-2', botId: 'b-push', prompt: BOT_FIXTURE_COPY.schedules['sch-2'], cadence: 'WEEKLY', hour: 18, weekday: 5, enabled: true, lastRunAt: '2026-11-21T09:00:00Z', lastError: 'BOT_BUSY' },
]
