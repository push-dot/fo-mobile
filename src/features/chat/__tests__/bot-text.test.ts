import { describe, expect, it } from 'vitest'
import { splitBotText } from '../utils/bot-text'
import { applyEvent, emptyChat } from '../utils/reducer'
import { ME_FALLBACK_NAME, QS_HUB_PARTS } from '../constants'
import { BOT_TEXT_TEXT } from './constants'

describe('bot text blocks', () => {
  it('keeps a plain answer as one paragraph', () => {
    expect(splitBotText(BOT_TEXT_TEXT.fixedCareerLines)).toEqual([{ kind: 'paragraph', text: BOT_TEXT_TEXT.fixedCareerLines }])
  })
  it('turns dash lines under a paragraph into one list', () => {
    expect(splitBotText(BOT_TEXT_TEXT.requirementsList)).toEqual([
      { kind: 'paragraph', text: BOT_TEXT_TEXT.requirementsSummarized },
      { kind: 'list', items: [BOT_TEXT_TEXT.paymentApprovalApi, BOT_TEXT_TEXT.settlementBatch, 'Kafka'] },
    ])
  })
})

describe('markdown tables', () => {
  it('reads a header, its rule line and the rows, with escaped pipes kept in the cell', () => {
    expect(splitBotText(BOT_TEXT_TEXT.fixTable)).toEqual([
      { kind: 'paragraph', text: BOT_TEXT_TEXT.fixIntro },
      { kind: 'table', head: [BOT_TEXT_TEXT.category, BOT_TEXT_TEXT.section], rows: [[BOT_TEXT_TEXT.strengthen, BOT_TEXT_TEXT.careerMoapay], [BOT_TEXT_TEXT.edit, QS_HUB_PARTS.skills.title]] },
      { kind: 'paragraph', text: BOT_TEXT_TEXT.end },
    ])
  })
  it('keeps a pipe line with no rule line below it as text', () => {
    expect(splitBotText(BOT_TEXT_TEXT.tableHeader)).toEqual([{ kind: 'paragraph', text: BOT_TEXT_TEXT.tableHeader }])
  })
})

describe('marked lists and link lines of a document run (ChatPh3Review, ChatPh6Result)', () => {
  it('keeps "- " lines marker-less and gives "• " lines their own marked block', () => {
    expect(splitBotText(BOT_TEXT_TEXT.fixedBullets)).toEqual([
      { kind: 'paragraph', text: BOT_TEXT_TEXT.fixed },
      { kind: 'list', items: [BOT_TEXT_TEXT.bulletA] },
      { kind: 'bullets', items: [ME_FALLBACK_NAME, BOT_TEXT_TEXT.bulletC] },
    ])
  })
  it('reads a line that opens with [label](/route) as a link line with its grey tail', () => {
    expect(splitBotText(BOT_TEXT_TEXT.endWithDraftLink)).toEqual([
      { kind: 'paragraph', text: BOT_TEXT_TEXT.end },
      { kind: 'link', label: BOT_TEXT_TEXT.resumeDraftV1, route: '/docs/push/d1', tail: BOT_TEXT_TEXT.preview },
    ])
  })
})

describe('answer sources', () => {
  const sources = [{ kind: 'posting' as const, id: 'p1', title: BOT_TEXT_TEXT.moapayPosting }]
  it('land on the last bot line of the turn', () => {
    const said = applyEvent(emptyChat, { type: 'agentText', id: 'a', text: BOT_TEXT_TEXT.fixed })
    const done = applyEvent(said, { type: 'sources', sources })
    expect(done.items[0]).toMatchObject({ type: 'agentText', sources })
  })
  it('are dropped when the turn said nothing', () => {
    const asked = applyEvent(emptyChat, { type: 'user', id: 'u', text: BOT_TEXT_TEXT.doIt })
    expect(applyEvent(asked, { type: 'sources', sources }).items).toEqual(asked.items)
  })
})

describe('splitBotText headings and grey lines (ChatResume)', () => {
  it('reads # as a title, ### as a role line and > as a grey line that may open a route', () => {
    expect(splitBotText(BOT_TEXT_TEXT.resumeOutline)).toEqual([
      { kind: 'paragraph', text: BOT_TEXT_TEXT.present },
      { kind: 'heading', level: 1, text: BOT_TEXT_TEXT.kimSeojunBackendDev },
      { kind: 'heading', level: 2, text: BOT_TEXT_TEXT.moapayTenure },
      { kind: 'bullets', items: [BOT_TEXT_TEXT.approvalApi] },
      { kind: 'sub', text: BOT_TEXT_TEXT.viewFullDraft, route: '/docs/push/d1' },
      { kind: 'sub', text: BOT_TEXT_TEXT.memo },
    ])
  })
})
