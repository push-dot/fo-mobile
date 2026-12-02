import { TEST_COPY } from '../__tests__/constants'
import { BOT_TEXT } from '../constants'
import { describe, expect, it } from 'vitest'
import type { BotLimit, PostingPick } from '../types'
import {
  afterLimitDelete,
  asLink,
  ctaEnabled,
  fieldValue,
  isSearchPhase,
  linkDue,
  linkResult,
  postingSearchTerm,
  presetPosting,
  typeQuery,
  chooseColor,
  clearPosting,
  closeSearch,
  failCreate,
  focusSearch,
  initialForm,
  limitCopy,
  linkFound,
  linkFailed,
  linkLabel,
  linkMissing,
  markFinding,
  onPostingChosen,
  pickPosting,
  postingMeta,
  postingOf,
  retryCreate,
  startLinkCheck,
  submitCreate,
} from './create-form'

const posting: PostingPick = { postingId: 'p1', company: TEST_COPY.moapay, title: TEST_COPY.backendEngineer }
const limit: BotLimit = { plan: 'FREE', max: 3, used: 3, table: { FREE: 3, PRO: 20, ULTRA: null } }

describe('create form', () => {
  it('starts idle on the first colour', () => {
    expect(initialForm()).toEqual({ phase: { kind: 'idle' }, color: 'teal' })
  })

  it('searches, then checks a link, then keeps the found posting unpicked', () => {
    const searching = focusSearch(initialForm())
    expect(searching.phase).toEqual({ kind: 'searching', query: '' })
    const checking = startLinkCheck(searching, 'https://careers.moapay.co.kr/jobs/1042')
    expect(checking.phase).toMatchObject({ kind: 'linkChecking', url: 'https://careers.moapay.co.kr/jobs/1042' })
    const finding = markFinding(checking)
    expect(markFinding(finding)).toBe(finding)
    const found = linkFound(finding, { ...posting, host: 'careers.moapay.co.kr', meta: TEST_COPY.metaDeadlineCareerSeoul })
    expect(found.phase.kind).toBe('linkOk')
    expect(submitCreate(found).action).toBe('none')
  })

  it('marks a link that is not a posting', () => {
    const checking = startLinkCheck(focusSearch(initialForm()), 'https://moapay.co.kr/about')
    expect(linkMissing(checking).phase).toEqual({ kind: 'linkBad', url: 'https://moapay.co.kr/about' })
    expect(submitCreate(linkMissing(checking)).action).toBe('none')
  })

  it('keeps a network failure off the not-a-posting line', () => {
    const checking = startLinkCheck(focusSearch(initialForm()), 'https://careers.moapay.co.kr/jobs/1042')
    const failed = linkFailed(markFinding(checking))
    expect(failed.phase).toEqual({ kind: 'linkRetry', url: 'https://careers.moapay.co.kr/jobs/1042' })
    expect(linkMissing(failed)).toBe(failed)
    expect(submitCreate(failed).action).toBe('none')
  })

  it('opens the company bot that already exists and does not create', () => {
    expect(onPostingChosen({ id: 'b-moa' }, posting)).toEqual({ type: 'open', botId: 'b-moa' })
  })

  it('picks a posting only when that company has no bot', () => {
    expect(onPostingChosen(null, posting)).toEqual({ type: 'pick', posting })
    const picked = pickPosting(initialForm(), posting)
    expect(picked.phase).toEqual({ kind: 'picked', posting })
    expect(submitCreate(picked)).toEqual({ action: 'create', posting, color: 'teal' })
  })

  it('submits from no other phase', () => {
    const searching = focusSearch(initialForm())
    const checking = startLinkCheck(searching, 'https://moapay.co.kr/about')
    const bad = linkMissing(checking)
    const creating = { ...pickPosting(initialForm(), posting), phase: { kind: 'creating' as const, posting } }
    const limited = failCreate(pickPosting(initialForm(), posting), 'limit')
    expect(submitCreate(initialForm()).action).toBe('none')
    expect(submitCreate(searching).action).toBe('none')
    expect(submitCreate(checking).action).toBe('none')
    expect(submitCreate(bad).action).toBe('none')
    expect(submitCreate(creating).action).toBe('none')
    expect(submitCreate(limited).action).toBe('none')
    expect(limited.phase).toEqual({ kind: 'limit' })
  })

  it('keeps the posting on an error and submits it again', () => {
    const picked = pickPosting(chooseColor(initialForm(), 'pink'), posting)
    const failed = failCreate(picked, 'error')
    expect(failed.phase).toEqual({ kind: 'error', posting })
    expect(failed.color).toBe('pink')
    expect(retryCreate(failed)).toEqual({ action: 'create', posting, color: 'pink' })
    expect(retryCreate(picked).action).toBe('none')
  })

  it('clears a pick and closes search back to idle', () => {
    expect(clearPosting(pickPosting(initialForm(), posting)).phase.kind).toBe('idle')
    expect(closeSearch(focusSearch(initialForm())).phase.kind).toBe('idle')
  })

  it('reads the limit table from the server limit', () => {
    expect(limitCopy(limit)).toEqual({
      title: TEST_COPY.limitTitleThree,
      body: TEST_COPY.limitBodyThree,
      rows: [
        { plan: 'FREE', value: TEST_COPY.countThree, current: true },
        { plan: 'PRO', value: TEST_COPY.countTwenty, current: false },
        { plan: 'ULTRA', value: BOT_TEXT.unlimited, current: false },
      ],
    })
  })

  it('says unlimited when the plan has no cap', () => {
    const ultra = limitCopy({ plan: 'ULTRA', max: null, used: 4, table: { FREE: 3, PRO: 20, ULTRA: null } })
    expect(ultra.title).toBe(BOT_TEXT.limitUnlimitedTitle)
    expect(ultra.rows[2]).toEqual({ plan: 'ULTRA', value: BOT_TEXT.unlimited, current: true })
  })
})

describe('posting lines', () => {
  const day = new Date(2026, 10, 20)

  it('formats a search row and a found link', () => {
    expect(postingMeta({ deadline: day, careerMin: 3, careerMax: null })).toBe(TEST_COPY.metaDeadlineCareer)
    expect(postingMeta({ deadline: null, careerMin: 0, careerMax: null })).toBe(TEST_COPY.metaAlwaysNewcomer)
    expect(postingMeta({ deadline: day, careerMin: 3, careerMax: null, location: TEST_COPY.seoul }, { location: true })).toBe(TEST_COPY.metaDeadlineCareerSeoul)
    expect(postingMeta({ deadline: day, careerMin: 4, careerMax: 6 })).toBe(TEST_COPY.metaDeadlineCareerRange)
  })

  it('treats a host path as a link and leaves a company name alone', () => {
    expect(asLink(TEST_COPY.moa)).toBeNull()
    expect(asLink(TEST_COPY.haneulCommerce)).toBeNull()
    expect(asLink('careers.moapay.co.kr/jobs/1042')).toBe('https://careers.moapay.co.kr/jobs/1042')
    expect(asLink('https://moapay.co.kr/about')).toBe('https://moapay.co.kr/about')
    expect(linkLabel('https://careers.moapay.co.kr/jobs/1042')).toBe('careers.moapay.co.kr/jobs/1042')
  })
})

describe('postingOf', () => {
  const posting: PostingPick = { postingId: 'p1', company: TEST_COPY.moa, title: TEST_COPY.backendEngineer }

  it('has no posting while searching, checking a link, or at the limit', () => {
    const form = initialForm()
    expect(postingOf(form.phase)).toBeNull()
    expect(postingOf(focusSearch(form).phase)).toBeNull()
    expect(postingOf(startLinkCheck(focusSearch(form), 'https://a.test/jobs/1').phase)).toBeNull()
    expect(postingOf(failCreate(form, 'limit').phase)).toBeNull()
  })

  it('returns the posting once one is picked', () => {
    expect(postingOf(pickPosting(initialForm(), posting).phase)).toEqual(posting)
  })
})

describe('form predicates', () => {
  const pick: PostingPick = { postingId: 'p1', company: TEST_COPY.moa, title: TEST_COPY.backend }

  it('names the search phases and the field text for each phase', () => {
    const searching = typeQuery(initialForm(), 'moa')
    expect(isSearchPhase(searching.phase)).toBe(true)
    expect(isSearchPhase(pickPosting(initialForm(), pick).phase)).toBe(false)
    expect(fieldValue(searching.phase)).toBe('moa')
    expect(fieldValue(startLinkCheck(searching, 'https://a.test/jobs/1').phase)).toBe('a.test/jobs/1')
    expect(fieldValue(pickPosting(initialForm(), pick).phase)).toBe(TEST_COPY.moaBackend)
    expect(ctaEnabled(pickPosting(initialForm(), pick).phase)).toBe(true)
    expect(ctaEnabled(searching.phase)).toBe(false)
  })

  it('searches postings only for a plain term and starts a link check only for the typed link', () => {
    expect(postingSearchTerm(typeQuery(initialForm(), ' moa ').phase)).toBe('moa')
    expect(postingSearchTerm(typeQuery(initialForm(), 'a.test/jobs/1').phase)).toBe('')
    const typed = typeQuery(initialForm(), 'a.test/jobs/1')
    expect(linkDue(typed, 'https://a.test/jobs/1').phase.kind).toBe('linkChecking')
    expect(linkDue(typed, 'https://b.test/jobs/1')).toBe(typed)
  })

  it('reads a link check into the found or missing phase', () => {
    const checking = startLinkCheck(focusSearch(initialForm()), 'https://a.test/jobs/1')
    expect(linkResult(checking, { status: 'not_a_posting' }).phase.kind).toBe('linkBad')
    const found = linkResult(checking, { status: 'found', postingId: 'p1', company: TEST_COPY.moa, title: TEST_COPY.backend, deadline: null, careerMin: 0, careerMax: null, location: TEST_COPY.seoul, host: 'a.test' })
    expect(found.phase).toMatchObject({ kind: 'linkOk', host: 'a.test', meta: TEST_COPY.metaAlwaysNewcomerSeoul })
  })

  it('presets a posting only on an idle form and returns to it after a limit delete', () => {
    expect(presetPosting(initialForm(), pick).phase.kind).toBe('picked')
    const searching = focusSearch(initialForm())
    expect(presetPosting(searching, pick)).toBe(searching)
    expect(afterLimitDelete(failCreate(initialForm(), 'limit'), pick).phase.kind).toBe('picked')
    expect(afterLimitDelete(failCreate(initialForm(), 'limit'), null).phase.kind).toBe('idle')
  })
})
