import { ApiError } from '@push/api-client'
import { DAY_HOURS, SCHEDULE_ERROR_COPY, SCHEDULE_LIMIT_DEFAULT, SCHEDULE_PROMPT_MAX, SCHEDULES_ROW, SCHEDULE_HALF_DAY_HOURS as HALF_DAY, WEEKDAY_NAMES, BOT_TEXT as T } from '../constants'
import type { BotSchedule, ScheduleDraft, SchedulesQueryState, SchedulesView } from '../types'

export const hourLabel = (hour: number) => `${hour < HALF_DAY ? T.am : T.pm} ${hour % HALF_DAY === 0 ? HALF_DAY : hour % HALF_DAY}${T.hourUnit}`

export const hourItems = () => DAY_HOURS.map((hour) => ({ key: String(hour), label: hourLabel(hour) }))

export const scheduleTiming = ({ cadence, hour, weekday }: Pick<BotSchedule, 'cadence' | 'hour' | 'weekday'>) => {
  if (cadence === 'WEEKLY') return `${T.weekly}${WEEKDAY_NAMES[weekday ?? 1]}${T.weekday}${hourLabel(hour)}`
  return `${cadence === 'DAILY' ? T.daily : T.weekdays} ${hourLabel(hour)}`
}

export const scheduleErrorLine = (code: string | null) => {
  if (code === null) return null
  return code === 'BOT_BUSY' ? T.busySkipped : T.runFailed
}

export const scheduleSaveError = (e: unknown) => {
  const code = e instanceof ApiError ? e.code : undefined
  const limit = e instanceof ApiError ? e.details?.limit : undefined
  if (code === 'SCHEDULE_LIMIT') return `${T.scheduleLimitHead}${Number.isInteger(limit) ? limit : SCHEDULE_LIMIT_DEFAULT}${T.scheduleLimitTail}`
  return (code && SCHEDULE_ERROR_COPY[code]) ?? T.scheduleFailed
}

export const schedulesValue = (count: number | null) => (count === null ? '' : `${count}${T.count}`)

export const schedulesView = (q: SchedulesQueryState): SchedulesView => {
  if (q.count !== null && q.count > 0) return 'list'
  if (q.isError) return 'error'
  if (q.count === 0) return 'empty'
  return q.isLoading ? 'loading' : 'error'
}

export const schedulesTitle = (count: number) => (count === 0 ? SCHEDULES_ROW : `${SCHEDULES_ROW} ${count}`)

export const scheduleBody = (input: ScheduleDraft) => {
  const prompt = input.prompt.trim()
  if (prompt.length === 0 || prompt.length > SCHEDULE_PROMPT_MAX) return null
  return { prompt, cadence: input.cadence, hour: input.hour, ...(input.cadence === 'WEEKLY' ? { weekday: input.weekday } : {}) }
}
