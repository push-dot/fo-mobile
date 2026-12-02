import { describe, expect, it } from 'vitest'
import { DEADLINE_TITLE, NOTIFICATION_GROUPS, TIME_LABEL_COPY } from '../constants'
import { groupLabel, notificationTitle, timeLabel } from './format'
import { TEST_COPY } from '../__tests__/constants'

const now = new Date(2026, 9, 20, 15, 0)
const at = (d: number, h: number, m = 0) => new Date(2026, 9, d, h, m).toISOString()

describe('notification time labels', () => {
  it('formats like the board', () => {
    expect(timeLabel(at(20, 14, 50), now)).toBe(TEST_COPY.tenMinutesAgo)
    expect(timeLabel(at(20, 13), now)).toBe(TEST_COPY.twoHoursAgo)
    expect(timeLabel(at(20, 9), now)).toBe(TEST_COPY.nineAm)
    expect(timeLabel(at(19, 22), now)).toBe(TIME_LABEL_COPY.yesterday)
    expect(timeLabel(at(17, 10), now)).toBe(TEST_COPY.octoberSeventeenth)
  })

  it('groups by day', () => {
    expect(groupLabel(at(20, 1), now)).toBe(NOTIFICATION_GROUPS[0])
    expect(groupLabel(at(16, 1), now)).toBe(NOTIFICATION_GROUPS[1])
    expect(groupLabel(at(1, 1), now)).toBe(NOTIFICATION_GROUPS[2])
  })
})

describe('notificationTitle', () => {
  it('names deadline alerts with the deadline title', () => {
    expect(notificationTitle({ type: 'DEADLINE', title: TEST_COPY.deadlineSoon })).toBe(DEADLINE_TITLE)
    expect(notificationTitle({ type: 'OFFER', title: TEST_COPY.offerReceived })).toBe(TEST_COPY.offerReceived)
  })
})
