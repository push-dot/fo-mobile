import { MOCK_CARDS_COPY, MOCK_PAGE_READ_OPTIONS } from '../constants'
import type { MockCard, MockFrame as Frame } from '../types'
import { pageReadSurface } from './surfaces'

export const DRAFT_V1_MD = MOCK_CARDS_COPY.draftV1.join('\n')

export const PAGE_READ_TRIGGER = MOCK_CARDS_COPY.pageReadTrigger

export const pageReadCard = (id: string, turn: string, company: string, host: string, now: Date): MockCard => ({
  id,
  turn,
  for: 'confirm',
  title: MOCK_CARDS_COPY.pageReadTitle(company),
  status: 'PENDING',
  at: now.toISOString(),
  expiresAt: null,
  options: MOCK_PAGE_READ_OPTIONS,
  summary: MOCK_CARDS_COPY.pageReadSummary(host),
})

export const pageReadFrames = (card: MockCard, turn: string, now: Date, firstSeq: number): Frame[] => {
  const at = now.toISOString()
  const stamp = (n: number) => ({ seq: firstSeq + n, turn, at })
  return [
    { type: 'status', text: MOCK_CARDS_COPY.awaiting, phase: 'waiting', since: at, for: 'confirm', cardId: card.id, ...stamp(0) },
    { ...pageReadSurface(card.id, card.title, card.summary!), ...stamp(1) },
    { type: 'done', operation: null, awaiting: 'approval', ...stamp(MOCK_CARDS_COPY.doneOffset) },
  ]
}
