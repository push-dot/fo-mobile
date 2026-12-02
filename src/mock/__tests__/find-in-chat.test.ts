import { describe, expect, it } from 'vitest'
import { mockFetch } from '../server'
import { seedThread } from '../bots'
import '../bot-chat'
import { pick } from '../bot-scripts/runs'
import { TEST_COPY } from './constants'

const matches = async (q: string) => {
  const res = await mockFetch(new Request(`http://x/api/v1/bots/b-moa/transcript/matches?q=${encodeURIComponent(q)}`))
  return ((await res.json()) as { data: { total: number; items: { messageId: string }[] } }).data
}

describe('ChatBotHeaderFind: the finished chat of ChatBotHeader', () => {
  it('finds the profile word three times, the newest first: the last answer, then the first answer twice', async () => {
    seedThread('b-moa', 'thread')
    const { total, items } = await matches(TEST_COPY.profile)
    expect(items.map((m) => m.messageId)).toEqual(['m-t-ask-ASSISTANT', 'm-t-req-ASSISTANT', 'm-t-req-ASSISTANT'])
    expect(total).toBe(3)
    expect((await matches(TEST_COPY.saved)).total).toBe(0)
  })
})

describe('ChatStates.2: the board draws a finished 3-line answer', () => {
  it('ends the run without awaiting a confirmation', () => {
    const steps = pick(TEST_COPY.fixCareersAsk, false)!.steps
    expect(JSON.stringify(steps.at(-1))).not.toContain('awaiting')
  })
})
