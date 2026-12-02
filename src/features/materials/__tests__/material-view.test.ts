import { TEST_COPY } from './constants'
import { DELETE_COPY, FACT_LABEL, ROW_COPY } from '../constants'
import { describe, expect, it } from 'vitest'
import type { BotId, BotRef } from '@/features/bots'
import type { Material, MaterialsPage } from '../types'
import { deleteCopy, detailFacts, detailTitle, listView, searchEmptyTitle, sendContextOf } from '../utils/material-view'

const now = new Date(2026, 10, 9, 15, 0)
const at = (m: number, d: number, h = 15, min = 0) => new Date(2026, m - 1, d, h, min)
const moapay: BotRef = { id: 'b1' as BotId, kind: 'company', name: TEST_COPY.moapay, color: 'teal' }
const dotori: BotRef = { id: 'b2' as BotId, kind: 'company', name: TEST_COPY.dotori, color: 'amber' }
const pushBot: BotRef = { id: 'b0' as BotId, kind: 'push', name: 'Push Bot', color: null }

const resume: Material = {
  kind: 'file', id: 'f1', title: TEST_COPY.seojunResumePdf, mimeType: 'application/pdf', bytes: 312_000, pages: 2, madeBy: { by: 'bot', bot: moapay }, updatedAt: at(11, 2, 15, 14),
}
const moaPosting: Material = {
  kind: 'posting', id: 'p1', title: TEST_COPY.backendEngineer, company: TEST_COPY.moapay, deadline: new Date(2026, 10, 20), closed: false, careerMin: 3, careerMax: null, employmentType: 'full_time', location: TEST_COPY.seoulGangnam, bookmarkedAt: at(11, 1),
}
const github: Material = {
  kind: 'link', id: 'l1', title: TEST_COPY.seojunGithub, url: 'https://github.com/seojun-kim', linkKind: 'github', addedAt: at(10, 3), lastCheck: { at: at(11, 8, 9), ok: true },
}

const page = (items: Partial<Record<'doc' | 'bookmark' | 'link', Material[]>>, counts = { doc: 8, bookmark: 6, link: 10 }): MaterialsPage => ({
  counts,
  sections: (['doc', 'bookmark', 'link'] as const).map((section) => ({ section, items: items[section] ?? [], hasMore: false })),
})

describe('listView', () => {
  it('shows the skeleton until the first answer, and the error board when that answer failed', () => {
    expect(listView({ data: undefined, isError: false }, 'all', '')).toEqual({ state: 'loading' })
    expect(listView({ data: undefined, isError: true }, 'all', '')).toEqual({ state: 'error' })
  })

  it('titles each section with its count and skips a section with no rows (Materials)', () => {
    const view = listView({ data: page({ doc: [resume], link: [github] }), isError: false }, 'all', '')
    expect(view.state === 'list' && view.rows.map((r) => (r.type === 'section' ? `${r.section} ${r.count}` : r.key))).toEqual(['doc 8', 'file:f1', 'link 10', 'link:l1'])
  })

  it.each(['all', 'doc', 'bookmark', 'link'] as const)('draws the empty board of the %s tab when it has nothing', (tab) => {
    expect(listView({ data: page({}, { doc: 0, bookmark: 0, link: 0 }), isError: false }, tab, '')).toEqual({ state: 'empty', empty: tab })
  })

  it('says the search found nothing, not that there is nothing, while a word is typed (MaterialsSearchEmpty)', () => {
    expect(listView({ data: page({}), isError: false }, 'doc', TEST_COPY.retroTalk)).toEqual({ state: 'empty', empty: 'search' })
    expect(listView({ data: page({}), isError: false }, 'doc', '   ')).toEqual({ state: 'empty', empty: 'doc' })
  })
})

describe('copy that names a word', () => {
  it.each([
    [TEST_COPY.retroTalk, TEST_COPY.retroTalkEmpty],
    [TEST_COPY.resume, TEST_COPY.resumeEmpty],
    [TEST_COPY.career, TEST_COPY.careerEmpty],
  ])('search empty for %s', (q, title) => {
    expect(searchEmptyTitle(q)).toBe(title)
  })

  it('asks before a delete in the words of MaterialDetailDelete, and toasts as DeleteDoc', () => {
    expect(deleteCopy(resume)).toEqual({
      title: TEST_COPY.deleteResumeAsk,
      body: DELETE_COPY.body,
      done: TEST_COPY.docDeleted,
      failed: TEST_COPY.docDeleteFailed,
    })
  })

  it('names a bookmark and a link by what they are', () => {
    expect(deleteCopy(moaPosting)).toMatchObject({ title: TEST_COPY.deleteBookmarkAsk, done: TEST_COPY.bookmarkDeleted })
    expect(deleteCopy({ ...github, title: TEST_COPY.portfolioLink })).toMatchObject({ title: TEST_COPY.deletePortfolioAsk, done: TEST_COPY.linkDeleted })
    expect(deleteCopy({ ...github, title: TEST_COPY.githubRepo }).title).toBe(TEST_COPY.deleteGithubRepoAsk)
    expect(deleteCopy({ ...github, title: TEST_COPY.blogPost }).title).toBe(TEST_COPY.deleteBlogPostAsk)
  })
})

describe('detail sheet', () => {
  it('prints MaterialDetailDoc', () => {
    expect(detailTitle(resume)).toBe(TEST_COPY.seojunResume)
    expect(detailFacts(resume, [moapay, dotori], now)).toEqual([
      { label: FACT_LABEL.kind, value: TEST_COPY.twoPages },
      { label: FACT_LABEL.madeAt, value: TEST_COPY.moapayBot },
      { label: FACT_LABEL.edited, value: TEST_COPY.nov2Pm314 },
      { label: FACT_LABEL.usedIn, value: TEST_COPY.moapayDotoriBots },
    ])
  })

  it('prints MaterialDetailBookmark', () => {
    expect(detailTitle(moaPosting)).toBe(TEST_COPY.moapayBackend)
    expect(detailFacts(moaPosting, [moapay], now)).toEqual([
      { label: FACT_LABEL.deadline, value: TEST_COPY.nov20DMinus11 },
      { label: FACT_LABEL.career, value: TEST_COPY.threeYearsFullTime },
      { label: FACT_LABEL.location, value: TEST_COPY.seoulGangnam },
      { label: FACT_LABEL.bookmark, value: TEST_COPY.nov1 },
    ])
  })

  it('prints MaterialDetailLink', () => {
    expect(detailTitle(github)).toBe(TEST_COPY.seojunGithub)
    expect(detailFacts(github, [moapay], now)).toEqual([
      { label: FACT_LABEL.address, value: 'github.com/seojun-kim' },
      { label: FACT_LABEL.kind, value: 'GitHub' },
      { label: FACT_LABEL.added, value: TEST_COPY.oct3 },
    ])
  })

  it('hides made-by and used-in when the server does not have the fact', () => {
    const gone = detailFacts({ ...resume, madeBy: { by: 'bot', bot: null }, pages: null }, [], now)
    expect(gone.map((f) => f.label)).toEqual([FACT_LABEL.kind, FACT_LABEL.edited])
    expect(gone[0]?.value).toBe('312KB')
    expect(detailFacts({ ...moaPosting, careerMin: null, employmentType: null, location: null }, [], now).map((f) => f.label)).toEqual([FACT_LABEL.deadline, FACT_LABEL.bookmark])
  })

  it('names who made a document, and reads a Push document as one', () => {
    const doc: Material = { kind: 'document', id: 'd1', title: TEST_COPY.baseResume, docKind: 'RESUME', madeBy: { by: 'bot', bot: pushBot }, updatedAt: at(10, 16, 9, 5) }
    expect(detailFacts(doc, [pushBot], now)).toEqual([
      { label: FACT_LABEL.kind, value: ROW_COPY.pushProfile },
      { label: FACT_LABEL.madeAt, value: 'Push Bot' },
      { label: FACT_LABEL.edited, value: TEST_COPY.oct16Am905 },
      { label: FACT_LABEL.usedIn, value: 'Push Bot' },
    ])
    expect(detailFacts({ ...resume, madeBy: { by: 'user' } }, [], now)[1]).toEqual({ label: FACT_LABEL.madeAt, value: ROW_COPY.byUser })
  })

  it('reads a deadline that has passed, a closed posting, and always open', () => {
    const facts = (m: Partial<Extract<Material, { kind: 'posting' }>>) => detailFacts({ ...moaPosting, ...m } as Material, [], now)[0]?.value
    expect(facts({ deadline: new Date(2026, 10, 1) })).toBe(TEST_COPY.nov1Closed)
    expect(facts({ closed: true })).toBe(TEST_COPY.nov20Closed)
    expect(facts({ deadline: null })).toBe(ROW_COPY.alwaysOpen)
    expect(facts({ careerMin: 0, careerMax: null })).toBe(TEST_COPY.nov20DMinus11)
    expect(detailFacts({ ...moaPosting, careerMin: 0, employmentType: 'intern' }, [], now)[1]?.value).toBe(TEST_COPY.newcomerIntern)
  })
})

describe('sendContextOf', () => {
  it('attaches to the bot whose profile opened the modal, and asks for a bot from the bot home', () => {
    expect(sendContextOf('b1')).toEqual({ from: 'bot', botId: 'b1' })
    expect(sendContextOf(undefined)).toEqual({ from: 'home' })
  })
})
