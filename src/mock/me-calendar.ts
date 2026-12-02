import type { CalendarEvent } from '@/features/my'
import { deadlineEvents } from './calendar-deadlines'
import { ME_CALENDAR_COPY as COPY } from './constants'
import { mock, page } from './server'
import { on } from './me-base'

const ev = (
  id: string,
  type: CalendarEvent['type'],
  title: string,
  startsAt: string,
  extra: Partial<CalendarEvent> = {},
): CalendarEvent => ({
  id,
  type,
  title,
  startsAt,
  endsAt: null,
  notes: '',
  ...extra,
})
const events: CalendarEvent[] = [
  ev('e1', 'FOLLOW_UP', COPY.titles.e1, on(10, 2, 11)),
  ev('e2', 'INTERVIEW', COPY.titles.e2, on(10, 8, 14)),
  ev('e3', 'DEADLINE', COPY.titles.e3, on(10, 15, 23, 59), {
    notes: COPY.notes.confirmDocs,
  }),
  ev('e4', 'CUSTOM', COPY.titles.e4, on(10, 16, 20)),
  ev('e5', 'INTERVIEW', COPY.titles.e5, on(10, 21, 15), {
    endsAt: on(10, 21, 16),
    notes: 'Google Meet',
  }),
  ev('e6', 'DEADLINE', COPY.titles.e6, on(10, 22, 23, 59), {
    notes: COPY.notes.confirmDocs,
  }),
  ev('e8', 'DEADLINE', COPY.titles.e8, on(10, 24, 23, 59)),
  ev('e9', 'FOLLOW_UP', COPY.titles.e9, on(10, 27, 10)),
  ev('e10', 'INTERVIEW', COPY.titles.e10, on(10, 29, 16), {
    endsAt: on(10, 29, 17),
    notes: COPY.notes.pangyo,
  }),
  ev('e11', 'CUSTOM', COPY.titles.e11, on(10, 29, 20)),
  ev('e12', 'FOLLOW_UP', COPY.titles.e12, on(10, 30, 10)),
  ev('e15', 'COFFEE_CHAT', COPY.titles.e15, on(10, 21, 18, 30), {
    notes: COPY.notes.fromOffer,
  }),
  ev('e14', 'FOLLOW_UP', COPY.titles.e14, on(10, 21, 17)),
  ev('e16', 'DEADLINE', COPY.titles.e16, on(10, 21, 23, 59), {
    notes: COPY.notes.confirmDocs,
  }),
]
const nextInterview = ev('e13', 'INTERVIEW', COPY.titles.e13, on(10, 21, 15), {
  endsAt: on(10, 21, 16),
  location: 'Google Meet',
  applicationId: 'a1',
})
mock('GET', 'calendar/events', ({ query }) => {
  const from = query.get('from') ?? ''
  const to = query.get('to') ?? '9999'
  const inWindow = [...events, ...deadlineEvents()].filter((e) => e.startsAt >= from && e.startsAt < to)
  return page(Date.parse(from) % 60_000 === 0 ? inWindow : [...inWindow, nextInterview], query)
})
mock('GET', 'integrations/google', () => ({ data: { enabled: true, connected: true, calendarStatus: 'CONNECTED' } }))
mock('POST', 'calendar/events', ({ body }) => {
  const e = ev(
    `e${Date.now()}`,
    'CUSTOM',
    '',
    new Date().toISOString(),
    body as Partial<CalendarEvent>,
  )
  events.push(e)
  return { data: e }
})
