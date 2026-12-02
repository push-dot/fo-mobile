import { TEST_COPY } from '../__tests__/constants'
import { describe, expect, it } from 'vitest'
import { ApiError } from '@push/api-client'
import { BOT_TEXT, SCHEDULES_ROW, WEEKDAY_ITEMS } from '../constants'
import { hourItems, hourLabel, scheduleBody, scheduleErrorLine, scheduleSaveError, scheduleTiming, schedulesTitle, schedulesValue, schedulesView } from './schedules'

describe('schedule timing line', () => {
  it('reads the hour in Korean twelve-hour time', () => {
    expect([0, 9, 12, 18, 23].map(hourLabel)).toEqual([TEST_COPY.am12, TEST_COPY.am9, TEST_COPY.pm12, TEST_COPY.pm6, TEST_COPY.pm11])
    expect(hourItems()).toHaveLength(24)
  })

  it('names the cadence and, for a weekly run, the weekday', () => {
    expect(scheduleTiming({ cadence: 'DAILY', hour: 9, weekday: null })).toBe(TEST_COPY.dailyAm9)
    expect(scheduleTiming({ cadence: 'WEEKDAYS', hour: 18, weekday: null })).toBe(TEST_COPY.weekdaysPm6)
    expect(scheduleTiming({ cadence: 'WEEKLY', hour: 9, weekday: 1 })).toBe(TEST_COPY.weeklyMondayAm9)
    expect(scheduleTiming({ cadence: 'WEEKLY', hour: 21, weekday: 0 })).toBe(TEST_COPY.weeklySundayPm9)
  })

  it('starts the weekday picker on Monday', () => {
    expect(WEEKDAY_ITEMS.map((w) => w.label).join('')).toBe(TEST_COPY.weekdaysMonFirst)
    expect(WEEKDAY_ITEMS[6]?.key).toBe('0')
  })
})

describe('schedule errors', () => {
  it('explains a skipped run when the bot was busy, and stays generic otherwise', () => {
    expect(scheduleErrorLine(null)).toBeNull()
    expect(scheduleErrorLine('BOT_BUSY')).toBe(BOT_TEXT.busySkipped)
    expect(scheduleErrorLine('INSUFFICIENT_CREDITS')).toBe(BOT_TEXT.runFailed)
  })

  it('names the limit when saving fails on it', () => {
    expect(scheduleSaveError(new ApiError('limit', 'SCHEDULE_LIMIT', 403, { limit: 5 }))).toBe(TEST_COPY.scheduleLimitFive)
    expect(scheduleSaveError(new ApiError('limit', 'SCHEDULE_LIMIT', 403))).toBe(TEST_COPY.scheduleLimitFive)
    expect(scheduleSaveError(new ApiError('consent', 'CONSENT_REQUIRED', 403))).toBe(BOT_TEXT.consentRequired)
    expect(scheduleSaveError(new Error('offline'))).toBe(BOT_TEXT.scheduleFailed)
  })
})

describe('schedule rows and body', () => {
  it('counts schedules on the profile row and the sheet title', () => {
    expect(schedulesValue(2)).toBe(TEST_COPY.countTwo)
    expect(schedulesValue(null)).toBe('')
    expect(schedulesTitle(0)).toBe(SCHEDULES_ROW)
    expect(schedulesTitle(3)).toBe(TEST_COPY.schedulesThree)
  })

  it('trims the prompt, refuses a blank or long one, and sends the weekday only for a weekly run', () => {
    expect(scheduleBody({ prompt: TEST_COPY.paddedPrompt, cadence: 'DAILY', hour: 9, weekday: 1 })).toEqual({ prompt: TEST_COPY.prompt, cadence: 'DAILY', hour: 9 })
    expect(scheduleBody({ prompt: 'a', cadence: 'WEEKLY', hour: 9, weekday: 3 })).toEqual({ prompt: 'a', cadence: 'WEEKLY', hour: 9, weekday: 3 })
    expect(scheduleBody({ prompt: '   ', cadence: 'DAILY', hour: 9, weekday: 1 })).toBeNull()
    expect(scheduleBody({ prompt: 'a'.repeat(501), cadence: 'DAILY', hour: 9, weekday: 1 })).toBeNull()
  })
})

describe('schedules sheet state', () => {
  it('shows loading until the list arrives, the retry note on an error, and the list over a later refetch error', () => {
    expect(schedulesView({ isLoading: true, isError: false, count: null })).toBe('loading')
    expect(schedulesView({ isLoading: false, isError: true, count: null })).toBe('error')
    expect(schedulesView({ isLoading: false, isError: false, count: 0 })).toBe('empty')
    expect(schedulesView({ isLoading: false, isError: false, count: 2 })).toBe('list')
    expect(schedulesView({ isLoading: false, isError: true, count: 2 })).toBe('list')
    expect(schedulesView({ isLoading: false, isError: false, count: null }), 'a paused offline query offers retry').toBe('error')
  })
})
