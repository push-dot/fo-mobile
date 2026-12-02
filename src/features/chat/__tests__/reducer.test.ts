import { describe, expect, it } from 'vitest'
import { applyEvent, emptyChat } from '../utils/reducer'
import { formatElapsed } from '../utils/status-line'
import type { ChatEvent, ChatState } from '../types'
import { REDUCER_TEXT } from './constants'
import type { TextRow } from './types'

const run = (events: ChatEvent[], from: ChatState = emptyChat) => events.reduce(applyEvent, from)

describe('applyEvent', () => {
  it('upserts items by id so a running tool turns done in place', () => {
    const s = run([
      { type: 'tool', id: 't1', action: REDUCER_TEXT.readPosting, state: 'run' },
      { type: 'agentText', id: 'a1', text: REDUCER_TEXT.reading },
      { type: 'tool', id: 't1', action: REDUCER_TEXT.readPosting, state: 'ok', result: REDUCER_TEXT.requiredPreferred },
    ])
    expect(s.items.map((i) => i.id)).toEqual(['t1', 'a1'])
    expect(s.items[0]).toMatchObject({ state: 'ok', result: REDUCER_TEXT.requiredPreferred })
  })

  it('starts the clock at the stamped time for a status frame that no start event stamped (a reopened or reset chat)', () => {
    const s = run([{ type: 'status', verbs: [REDUCER_TEXT.boosting], at: 5_000 }])
    expect(s.working).toEqual({ verbs: [REDUCER_TEXT.boosting], startedAt: 5_000 })
    expect(applyEvent(s, { type: 'status', verbs: [REDUCER_TEXT.addingKeywords] }).working?.startedAt).toBe(5_000)
  })

  it('appends streamed tokens to the last agent line only', () => {
    const s = run([
      { type: 'token', text: REDUCER_TEXT.okStem },
      { type: 'token', text: REDUCER_TEXT.okEnding },
      { type: 'tool', id: 't', action: REDUCER_TEXT.readResume, state: 'ok' },
      { type: 'token', text: REDUCER_TEXT.next },
    ])
    expect(s.items.filter((i) => i.type === 'agentText').map((i) => (i as TextRow).text)).toEqual([REDUCER_TEXT.okPolite, REDUCER_TEXT.next])
  })

  it('keeps earlier item references stable when appending tokens', () => {
    let s = run([{ type: 'user', id: 'u1', text: 'hi' }])
    const userRef = s.items[0]
    s = applyEvent(s, { type: 'token', text: REDUCER_TEXT.helloFirst })
    expect(s.items[0]).toBe(userRef)
    const midRef = s.items[1]
    s = applyEvent(s, { type: 'token', text: REDUCER_TEXT.helloSecond })
    expect(s.items[0]).toBe(userRef)
    expect(s.items[1]).not.toBe(midRef)
    expect(s.items[1]).toMatchObject({ type: 'agentText', text: REDUCER_TEXT.hello })
  })

  it('stop ends the run with one notice line and remembers it for the next message', () => {
    const s = run([
      { type: 'start', at: 0 },
      { type: 'tool', id: 'ok', action: REDUCER_TEXT.readPosting, state: 'ok' },
      { type: 'tool', id: 'r', action: REDUCER_TEXT.fitScore, state: 'run', result: REDUCER_TEXT.comparing },
      { type: 'stop' },
    ])
    expect(s.working).toBeNull()
    expect(s.interrupted).toBe(true)
    expect(s.items.at(-1)).toMatchObject({ type: 'notice', notice: { kind: 'stopped', resumable: false } })
    expect(applyEvent(s, { type: 'start', at: 5 }).interrupted).toBe(false)
  })

  it('done adds the worked line with elapsed seconds', () => {
    const s = run([{ type: 'start', at: 0 }, { type: 'done', at: 72_000 }])
    expect(s.working).toBeNull()
    expect(s.items.at(-1)).toMatchObject({ type: 'worked', seconds: 72 })
    expect(formatElapsed(72)).toBe(REDUCER_TEXT.oneMinTwelve)
    expect(formatElapsed(14)).toBe(REDUCER_TEXT.fourteenSeconds)
  })

  it('queues messages sent while working', () => {
    const s = run([{ type: 'queue', text: 'a' }, { type: 'queue', text: 'b' }, { type: 'dequeue' }])
    expect(s.queue).toEqual([{ text: 'b' }])
  })

  it('error ends the run and shows the message', () => {
    const s = run([{ type: 'start', at: 0 }, { type: 'error', id: 'e', text: REDUCER_TEXT.creditsShort }])
    expect(s.working).toBeNull()
    expect(s.items.at(-1)).toMatchObject({ type: 'error', text: REDUCER_TEXT.creditsShort })
  })
})
