import { BOT_COLORS, EN_DASH, PLAN_ORDER, BOT_TEXT as T } from '../constants'
import type { BotColor, BotLimit, CreateAction, CreateForm, CreatePhase, ExistingBotRef, LinkCheck, LinkFoundPosting, PostingChoice, PostingFacts, PostingMetaOptions, PostingPick, LimitCopy } from '../types'

export const postingOf = (phase: CreatePhase): PostingPick | null => ('posting' in phase ? phase.posting : null)

export const initialForm = (): CreateForm => ({
  phase: { kind: 'idle' },
  color: BOT_COLORS[0],
})

export const chooseColor = (form: CreateForm, color: BotColor): CreateForm => ({ ...form, color })

export const focusSearch = (form: CreateForm): CreateForm => ({ ...form, phase: { kind: 'searching', query: '' } })

export const closeSearch = (form: CreateForm): CreateForm => ({ ...form, phase: { kind: 'idle' } })

export const clearPosting = (form: CreateForm): CreateForm => ({ ...form, phase: { kind: 'idle' } })

export const setQuery = (form: CreateForm, query: string): CreateForm =>
  form.phase.kind === 'searching' ? { ...form, phase: { kind: 'searching', query } } : form

export const startLinkCheck = (form: CreateForm, url: string): CreateForm => ({
  ...form,
  phase: { kind: 'linkChecking', url },
})

export const linkWaitUrl = (phase: CreatePhase) => (phase.kind === 'linkChecking' || phase.kind === 'linkFinding' ? phase.url : null)

const linkUrl = (form: CreateForm) => linkWaitUrl(form.phase)

export const markFinding = (form: CreateForm): CreateForm => {
  const url = linkUrl(form)
  return form.phase.kind === 'linkChecking' && url ? { ...form, phase: { kind: 'linkFinding', url } } : form
}

export const linkFound = (form: CreateForm, found: LinkFoundPosting): CreateForm => {
  const url = linkUrl(form)
  if (!url) return form
  const { host, meta, ...posting } = found
  return { ...form, phase: { kind: 'linkOk', url, posting, host, meta } }
}

export const linkMissing = (form: CreateForm): CreateForm => {
  const url = linkUrl(form)
  return url ? { ...form, phase: { kind: 'linkBad', url } } : form
}

export const linkFailed = (form: CreateForm): CreateForm => {
  const url = linkUrl(form)
  return url ? { ...form, phase: { kind: 'linkRetry', url } } : form
}

export const pickPosting = (form: CreateForm, posting: PostingPick): CreateForm => ({
  ...form,
  phase: { kind: 'picked', posting },
})

export const onPostingChosen = (existing: ExistingBotRef | null, posting: PostingPick): PostingChoice =>
  existing ? { type: 'open', botId: existing.id } : { type: 'pick', posting }

export const submitCreate = (form: CreateForm): CreateAction => {
  if (form.phase.kind !== 'picked') return { action: 'none' }
  return { action: 'create', posting: form.phase.posting, color: form.color }
}

export const retryCreate = (form: CreateForm): CreateAction => {
  if (form.phase.kind !== 'error') return { action: 'none' }
  return { action: 'create', posting: form.phase.posting, color: form.color }
}

export const beginCreate = (form: CreateForm): CreateForm => {
  const action = form.phase.kind === 'error' ? retryCreate(form) : submitCreate(form)
  if (action.action !== 'create') return form
  return { ...form, phase: { kind: 'creating', posting: action.posting } }
}

export const failCreate = (form: CreateForm, reason: 'limit' | 'error'): CreateForm => {
  if (reason === 'limit') return { ...form, phase: { kind: 'limit' } }
  const posting = postingOf(form.phase)
  if (!posting) return form
  return { ...form, phase: { kind: 'error', posting } }
}

const countLabel = (max: number | null): string => (max === null ? T.unlimited : `${max}${T.count}`)

export const limitCopy = (limit: BotLimit): LimitCopy => ({
  title: limit.max === null ? T.limitUnlimitedTitle : `${T.limitTitleHead}${limit.max}${T.limitTitleTail}`,
  body: limit.max === null ? T.limitUnlimitedBody : `${T.limitBodyHead}${limit.max}${T.limitBodyTail}`,
  rows: PLAN_ORDER.map((plan) => ({
    plan,
    value: countLabel(limit.table[plan]),
    current: plan === limit.plan,
  })),
})

const deadlineLine = (deadline: Date | null): string => {
  if (!deadline) return T.always
  return `${T.deadline}${deadline.getMonth() + 1}${T.month}${deadline.getDate()}${T.day}`
}

const careerLine = (min: number | null, max: number | null): string | null => {
  if (min === null) return null
  if (min === 0 && (max === null || max === 0)) return T.newcomer
  if (max === null) return `${T.career}${min}${T.yearsOrMore}`
  if (max === min) return min === 0 ? T.newcomer : `${T.career}${min}${T.years}`
  return `${T.career}${min}${EN_DASH}${max}${T.years}`
}

export const postingMeta = (facts: PostingFacts, options?: PostingMetaOptions): string => {
  const parts = [deadlineLine(facts.deadline)]
  const career = careerLine(facts.careerMin, facts.careerMax)
  if (career) parts.push(career)
  if (options?.location && facts.location) parts.push(facts.location)
  return parts.join(' · ')
}

export const asLink = (query: string): string | null => {
  const value = query.trim()
  if (/^https?:\/\//i.test(value)) return value
  if (/\s/.test(value) || !value.includes('.') || !value.includes('/')) return null
  return `https://${value}`
}

export const linkLabel = (url: string): string => url.replace(/^https?:\/\//i, '')

const SEARCH_KINDS: ReadonlySet<CreatePhase['kind']> = new Set(['searching', 'linkChecking', 'linkFinding', 'linkRetry', 'linkOk', 'linkBad'])

const CTA_KINDS: ReadonlySet<CreatePhase['kind']> = new Set(['picked', 'creating', 'error'])

export const isSearchPhase = (phase: CreatePhase) => SEARCH_KINDS.has(phase.kind)

export const ctaEnabled = (phase: CreatePhase) => CTA_KINDS.has(phase.kind)

export const pickedLine = (posting: PostingPick) => `${posting.company} · ${posting.title}`

export const fieldValue = (phase: CreatePhase) => {
  if (phase.kind === 'searching') return phase.query
  if ('url' in phase) return linkLabel(phase.url)
  if ('posting' in phase) return pickedLine(phase.posting)
  return ''
}

export const linkResult = (form: CreateForm, check: LinkCheck): CreateForm =>
  check.status === 'not_a_posting'
    ? linkMissing(form)
    : linkFound(form, {
        postingId: check.postingId,
        company: check.company,
        title: check.title,
        host: check.host,
        meta: postingMeta({ deadline: check.deadline, careerMin: check.careerMin, careerMax: check.careerMax, location: check.location }, { location: true }),
      })

export const searchTerm = (phase: CreatePhase) => (phase.kind === 'searching' ? phase.query.trim() : '')

export const postingSearchTerm = (phase: CreatePhase) => {
  const q = searchTerm(phase)
  return q && !asLink(q) ? q : ''
}

export const linkDue = (form: CreateForm, url: string): CreateForm =>
  form.phase.kind === 'searching' && asLink(form.phase.query) === url ? startLinkCheck(form, url) : form

export const presetPosting = (form: CreateForm, posting: PostingPick): CreateForm => (form.phase.kind === 'idle' ? pickPosting(form, posting) : form)

export const afterLimitDelete = (form: CreateForm, from: PostingPick | null): CreateForm => (from ? pickPosting(form, from) : closeSearch(form))

export const typeQuery = (form: CreateForm, text: string): CreateForm => setQuery(form.phase.kind === 'searching' ? form : focusSearch(form), text)
