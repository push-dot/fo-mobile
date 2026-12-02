import type { CalendarEvent } from '../types'

export const nextEventFor = <T extends Pick<CalendarEvent, 'applicationId' | 'startsAt'>>(events: T[], applicationId: string) =>
  events.filter((e) => e.applicationId === applicationId).sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null
