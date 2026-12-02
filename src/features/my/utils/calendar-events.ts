import { CALENDAR_COPY, EVENT_TYPES, MINUTE_MS, MINUTES_PER_HOUR } from '../constants'
import type { CalendarEvent } from '../types'

export const eventTypeLabel = (k: CalendarEvent['type']) => EVENT_TYPES.find((t) => t.key === k)?.label ?? ''

const durationLabel = (e: Pick<CalendarEvent, 'startsAt' | 'endsAt'>) => {
  const mins = e.endsAt ? Math.round((Date.parse(e.endsAt) - Date.parse(e.startsAt)) / MINUTE_MS) : 0
  if (mins >= MINUTES_PER_HOUR) return `${mins / MINUTES_PER_HOUR}${CALENDAR_COPY.hours}`
  return mins > 0 ? `${mins}${CALENDAR_COPY.minutes}` : ''
}

export const eventSubline = (e: CalendarEvent) => [e.notes, durationLabel(e)].filter(Boolean).join(' · ')

export const sortedEvents = <T extends Pick<CalendarEvent, 'startsAt'>>(events: T[] | undefined) => [...(events ?? [])].sort((a, b) => a.startsAt.localeCompare(b.startsAt))

export const dayRange = (day: Date) => {
  const from = new Date(day.getFullYear(), day.getMonth(), day.getDate())
  const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1)
  return { from: from.toISOString(), to: to.toISOString() }
}
