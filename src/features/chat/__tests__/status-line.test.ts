import { describe, expect, it } from 'vitest'
import { AWAITING_TEXT, DISCONNECT_REASON, QUEUED_STATUS_TEXT, STATUS_COPY, STATUS_STEPS, STOPPING_TEXT } from '../constants'
import { isStopping, lineFromWorking, noticeBubble, statusLineView } from '../utils/status-line'
import type { LiveLine } from '../types'
import { STATUS_LINE_TEXT } from './constants'

const at = (ms: number) => new Date(ms)
const NOW = at(161_000)

const run = (line: LiveLine) => statusLineView(line, NOW)

describe('isStopping', () => {
  it('is true only while the stop line is the run status (the composer then draws a grey send button)', () => {
    expect(isStopping({ verbs: [STOPPING_TEXT] })).toBe(true)
    expect(isStopping({ verbs: [STATUS_LINE_TEXT.readingPosting] })).toBe(false)
    expect(isStopping(null)).toBe(false)
  })
})

describe('statusLineView', () => {
  it('draws the waiting state as an in-progress line (ChatBotStatusQueue, rule 51)', () => {
    const since = at(161_000 - 12_000)
    expect(run({ kind: 'run', phase: 'queued', since, ahead: 0 })).toMatchObject({ mascot: 'idle', tone: 'neutral', text: STATUS_COPY.queue, tail: STATUS_LINE_TEXT.twelveSeconds })
    expect(run({ kind: 'run', phase: 'queued', since, ahead: 2 })).toMatchObject({ text: STATUS_LINE_TEXT.queued, tail: STATUS_LINE_TEXT.twelveSeconds })
  })

  it('draws stopping as a grey line that counts nothing (ChatBotStatusStopped)', () => {
    expect(run({ kind: 'run', phase: 'working', since: at(NOW.getTime() - 5_000), text: STOPPING_TEXT })).toMatchObject({ mascot: 'idle', still: true, tone: 'quiet', text: STOPPING_TEXT, tail: null })
  })

  it('prints the server sentence for thinking, working, and waiting', () => {
    expect(run({ kind: 'run', phase: 'thinking', since: at(NOW.getTime() - 4_000), text: STATUS_COPY.think })).toMatchObject({
      mascot: 'think',
      tone: 'neutral',
      text: STATUS_COPY.think,
      tail: STATUS_LINE_TEXT.fourSeconds,
      accessibilityLabel: STATUS_LINE_TEXT.thinkingFour,
    })
    expect(run({ kind: 'run', phase: 'working', since: at(NOW.getTime() - 38_000), text: STATUS_LINE_TEXT.readingRequirements })).toMatchObject({
      mascot: 'work',
      tone: 'neutral',
      text: STATUS_LINE_TEXT.readingRequirements,
      tail: STATUS_LINE_TEXT.thirtyEightSeconds,
    })
    expect(run({ kind: 'waiting', since: at(NOW.getTime() - 72_000), for: 'answer', cardId: 'c', text: AWAITING_TEXT.choice })).toMatchObject({
      mascot: 'help',
      tone: 'help',
      text: AWAITING_TEXT.choice,
      tail: STATUS_LINE_TEXT.oneMinTwelve,
    })
    expect(run({ kind: 'waiting', since: at(NOW.getTime() - 24_000), for: 'confirm', cardId: 'c', text: AWAITING_TEXT.approval }).tail).toBe(STATUS_LINE_TEXT.twentyFourSeconds)
  })

  it('draws no stop, failure or error in the status line: they are bubbles', () => {
    expect(noticeBubble({ kind: 'stopped', resumable: true })).toEqual({ text: STATUS_COPY.stopResumable })
    expect(noticeBubble({ kind: 'stopped', resumable: false })).toEqual({ text: STATUS_COPY.stopDropped })
    expect(noticeBubble({ kind: 'failed', text: STATUS_LINE_TEXT.directionCheckFailed })).toEqual({ text: STATUS_LINE_TEXT.directionCheckFailed })
    expect(noticeBubble({ kind: 'error', code: 'DISCONNECTED', reason: DISCONNECT_REASON })).toEqual({ text: STATUS_LINE_TEXT.connectionLostRetry })
    expect(noticeBubble({ kind: 'error', code: undefined, reason: STATUS_LINE_TEXT.tookTooLong })).toEqual({ text: STATUS_LINE_TEXT.timeoutRetry })
    expect(noticeBubble({ kind: 'error', code: undefined, reason: null })).toEqual({ text: STATUS_LINE_TEXT.genericRetry })
  })

  it('clamps a clock that is behind the server at 0 seconds', () => {
    expect(statusLineView({ kind: 'run', phase: 'thinking', since: at(10_000), text: STATUS_COPY.think }, at(0)).tail).toBe(STATUS_LINE_TEXT.zeroSeconds)
  })

  it('prints the 13 step sentences in board order', () => {
    expect(STATUS_STEPS).toEqual([
      STATUS_LINE_TEXT.readingDoc,
      STATUS_LINE_TEXT.readingRequirements,
      STATUS_LINE_TEXT.extractingStacks,
      STATUS_LINE_TEXT.comparingStacks,
      STATUS_LINE_TEXT.comparingCareer,
      STATUS_LINE_TEXT.computingFit,
      STATUS_LINE_TEXT.choosingFixes,
      STATUS_LINE_TEXT.writingCareer,
      STATUS_LINE_TEXT.writingCoverLetter,
      STATUS_LINE_TEXT.choosingFormat,
      STATUS_LINE_TEXT.makingPdf,
      STATUS_LINE_TEXT.reviewingResult,
      STATUS_LINE_TEXT.savingToDocs,
    ])
    for (const text of STATUS_STEPS) {
      expect(run({ kind: 'run', phase: 'working', since: NOW, text })).toMatchObject({ mascot: 'work', tone: 'neutral', text, tail: STATUS_LINE_TEXT.zeroSeconds })
    }
  })

  it('draws a status without the ellipsis the server appends (ChatPh5)', () => {
    expect(lineFromWorking([STATUS_LINE_TEXT.savingToProfileEllipsis], NOW)).toMatchObject({ phase: 'working', text: STATUS_LINE_TEXT.savingToProfile })
    expect(lineFromWorking([STOPPING_TEXT], NOW)).toMatchObject({ text: STOPPING_TEXT })
  })

  it('reads a stored thinking verb as thinking', () => {
    expect(lineFromWorking([STATUS_LINE_TEXT.thinking], NOW)).toMatchObject({ phase: 'thinking', text: STATUS_COPY.think })
    expect(lineFromWorking([QUEUED_STATUS_TEXT], NOW)).toMatchObject({ phase: 'queued', ahead: 0 })
  })
})
