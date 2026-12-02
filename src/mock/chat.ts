import type { A2uiFrame, ConversationTurn, UserLink } from '@push/api-client'
import type { Step } from '@/features/chat'
import { AWAITING_TEXT } from '@/features/chat/constants'
import { kindOf } from '@/features/chat/utils/links'
import { choiceIds, fixtureFrame, withSurfaceId } from './a2ui-fixtures'
import { fail, generic, PROFILE_CHANGE_ASK, PROFILE_CHANGE_HEADLINE, PROFILE_CHANGE_REPLY, profileChangeRun, JD_LINES, MOA, next, PH1, pick, PROFILE_NAME, PROFILE_TODO, RESUME, startDocument, tailorResume, TODO, TODO_PLUS, verifyFail } from './bot-scripts/runs'
import { PROFILE_REVIEW_COUNTS, PROFILE_REVIEW_HUNKS } from './bot-scripts/review-doc'
import { editSurface, profileSurface, surface, todoSurface } from './bot-scripts/surfaces'
import { recordRun } from './bots'
import { docs } from './chat-docs'
import { consent } from './consent-state'
import { scenario, waiting } from './run-state'
import { botProfileChange } from './me'
import { mock, page } from './server'
import { MOCK_CHAT_COPY, MOCK_CHAT_CREDITS, MOCK_CHAT_LINKS, MOCK_CHAT_RUN, MOCK_CHAT_TIME, MOCK_CHAT_USAGE, MOCK_ERROR_CODE, MOCK_HTTP_STATUS, MOCK_QUICK_STARTS, MOCK_RUN_SCRIPT, MOCK_RUNS_COPY as RUNS } from './constants'
import type { ChatCard as Card, ChatFrame as Frame, MockAccount, MockCardKind, MockConsentBody, MockLinkBody, MockStoredEvent, MockTermsBody, MockTerms as Terms, MockUnseqEvent, RunBody } from './types'
import { LEGAL_VERSION } from '@push/shared'

const ago = (min: number) => new Date(Date.now() - min * MOCK_CHAT_TIME.minuteMs).toISOString()

const running = new Set(['c-dotori'])

const accepted = () => new Date().toISOString()
const terms: Terms = { version: LEGAL_VERSION, age14At: accepted(), serviceTermsAt: accepted(), privacyAt: accepted(), marketing: false, marketingAt: null }
export const forgetRequiredTerms = () => Object.assign(terms, { age14At: null, serviceTermsAt: null, privacyAt: null })
mock('GET', 'me/consents', () => ({ data: { referenceData: consent.referenceData, updatedAt: null, terms } }))
mock('PUT', 'me/consents', ({ body }) => {
  consent.referenceData = (body as MockConsentBody).referenceData === true
  return { data: { referenceData: consent.referenceData, updatedAt: new Date().toISOString(), terms } }
})
mock('PUT', 'me/consents/terms', ({ body }) => {
  const marketing = (body as MockTermsBody).marketing
  if (typeof marketing === 'boolean') Object.assign(terms, { marketing, marketingAt: new Date().toISOString() })
  return { data: { referenceData: consent.referenceData, updatedAt: null, terms } }
})
const BUSY = new Set(['queue-busy', MOCK_CHAT_COPY.busyPrompt])

const runCount = { n: 0 }

const isCard = (f: Frame) => f.type === 'a2ui' && (f.kind === 'approval' || f.kind === 'choice')

const answerMode = (card: Card) => {
  const update = card.messages.find((m) => 'updateComponents' in m)
  return update && 'updateComponents' in update ? update.updateComponents.components.find((c) => c.component === 'PushChoice')?.answer : undefined
}

const choiceOf = (card: Card, optionId: string) => (optionId === 'cancel' ? -1 : optionId === 'submit' ? 0 : Math.max(0, choiceIds(card).indexOf(optionId)))

const typedChoice = (card: Card) => {
  const ids = choiceIds(card)
  if (answerMode(card) === 'submit') return 0
  return ids.includes('apply') ? ids.indexOf('apply') : ids.length - 1
}

const scoped = (f: Frame, prefix: string): Frame => {
  switch (f.type) {
    case 'tool':
      return { ...f, name: f.name === 'update_my_profile' ? f.name : `${prefix}-${f.name}` }
    case 'a2ui':
      return isCard(f) ? f : { ...withSurfaceId(f, `${prefix}-${f.surfaceId}`), seq: f.seq }
    default:
      return f
  }
}

const serve = (id: string, steps: Step[], prefix?: string): Step[] => {
  let seq = lastSeq.get(id) ?? 0
  const at = new Date().toISOString()
  const out: Step[] = steps.flatMap((st) => {
    const frame = prefix ? scoped(st.frame, prefix) : st.frame
    const card = frame.type === 'a2ui' && isCard(frame) ? frame : undefined
    const wait: Step[] = card
      ? [{ wait: st.wait, frame: { type: 'status', text: AWAITING_TEXT[card.kind as MockCardKind], phase: 'waiting', for: card.kind === 'approval' ? 'confirm' : 'answer', cardId: card.surfaceId, since: at, seq: ++seq } as Frame }]
      : []
    return [...wait, { ...st, ...(wait.length ? { wait: 0 } : {}), frame: { ...frame, seq: ++seq } }]
  })
  lastSeq.set(id, seq)
  const card = out.map((st) => st.frame).findLast((f): f is Card & Frame => isCard(f))
  if (card) waiting.set(id, card)
  else waiting.delete(id)
  return out
}

const closeStored = (id: string): Step[] => {
  running.delete(id)
  return []
}

const script = (b: RunBody, card: Card | undefined, choice: number | undefined): Step[] => {
  const id = b.conversationId
  const state = scenario.get(id)
  if (card && state && choice !== undefined) {
    const verifying = card.surfaceId === 'ph2x-level' && choice !== 3 && !state.verified
    if (verifying) state.verified = true
    return verifying ? verifyFail : (next[card.surfaceId] ?? (() => generic(b.text ?? '')))(choice, state.labels)
  }
  if (!state && (running.has(id) || id === MOCK_CHAT_RUN.resumableBot)) {
    scenario.set(id, { prefix: `r${++runCount.n}`, labels: TODO })
    return startDocument
  }
  if (b.interrupted && state && !pick(b.text ?? '', true, undefined, b.intent, account.run)) {
    scenario.set(id, { prefix: `r${++runCount.n}`, labels: TODO_PLUS })
    return tailorResume
  }
  if ((b.text ?? '').trim().toLowerCase() === PROFILE_CHANGE_ASK) {
    const changeId = botProfileChange(PROFILE_CHANGE_HEADLINE)
    recordRun(id, PROFILE_CHANGE_ASK, PROFILE_CHANGE_REPLY, changeId)
    scenario.set(id, { prefix: `r${++runCount.n}`, labels: TODO })
    return profileChangeRun(changeId)
  }
  const p = pick(b.text ?? '', false, b.attachment, b.intent, account.run)!
  if (account.once) Object.assign(account, { run: undefined, once: false })
  scenario.set(id, { prefix: `r${++runCount.n}`, labels: p.labels ?? TODO })
  return p.steps
}

mock('POST', 'chat/runs', ({ body }) => {
  const b = body as RunBody
  const id = b.conversationId
  const card = b.interrupted ? undefined : waiting.get(id)
  if (b.resolve && b.resolve.approvalId !== card?.surfaceId) return { data: closeStored(id) }
  const choice = card && (b.resolve ? choiceOf(card, b.resolve.optionId) : typedChoice(card))
  if (BUSY.has((b.text ?? '').trim().toLowerCase())) return { data: serve(id, fail(MOCK_ERROR_CODE.queueBusy, { retryAfterSec: MOCK_CHAT_RUN.retryAfterSec })) }
  if (account.spent && choice === undefined) return { data: serve(id, fail(MOCK_ERROR_CODE.insufficientCredits)) }
  const steps = script(b, card, choice)
  const out = serve(id, steps, scenario.get(id)!.prefix)
  running.delete(id)
  return { data: out }
})

const stored = (frame: A2uiFrame) => frame as MockStoredEvent
const doneTodo = (id: string, labels: string[]) => todoSurface(id, labels, labels.length)
const numbered = (events: MockUnseqEvent[]) => events.map((e, i) => ({ ...e, seq: i + 1 }) as MockStoredEvent)
const storedTurns: Record<string, ConversationTurn['events']> = {
  'c-moa': numbered([
    stored(doneTodo('analyze', PH1)),
    { type: 'tool', name: 'read_resume', state: 'ok', summary: RUNS.readResume, target: RESUME, resultLine: RUNS.resumeSummary },
    { type: 'tool', name: 'analyze_posting', state: 'ok', summary: RUNS.readPosting, target: MOA, resultLine: RUNS.requirementCount, extra: JD_LINES },
    { type: 'tool', name: 'fit_score', state: 'ok', summary: RUNS.fitScore, target: RUNS.weightedItems, resultLine: RUNS.fitPoints },
    stored(surface('fit', 'moa-fit')),
    { type: 'token', text: MOCK_CHAT_COPY.careerFirst },
    stored(editSurface('moa-edit', PROFILE_REVIEW_HUNKS.map(({ sign, text }) => ({ sign, text })), MOCK_RUN_SCRIPT.doc, RUNS.editTitle(PROFILE_REVIEW_COUNTS.added, PROFILE_REVIEW_COUNTS.removed))),
  ]),
  'c-dotori': numbered([
    { type: 'tool', name: 'write_draft', state: 'ok', summary: RUNS.writeDraft, target: RUNS.draftV1, resultLine: RUNS.draftShape },
    stored(fixtureFrame('choice-single', 'ph3-review', { open: false, picked: [] })),
  ]),
  'c-career': numbered([stored(doneTodo('career', PROFILE_TODO)), stored(profileSurface('career-result', PROFILE_NAME, MOCK_RUN_SCRIPT.doc))]),
}

const lastSeq = new Map(Object.entries(storedTurns).map(([id, events]) => [id, Math.max(...events.map((e) => e.seq ?? 0))]))
const links: UserLink[] = MOCK_CHAT_LINKS.map(({ agoMin, ...link }) => ({ ...link, createdAt: ago(agoMin) }))

const deletedLinks = new Set<string>()
const linkNotFound = { status: MOCK_HTTP_STATUS.notFound, body: { error: { code: MOCK_ERROR_CODE.notFound, message: 'link' } } }

mock('GET', 'me/links', ({ query }) => {
  const kind = query.get('kind')
  const live = links.filter((l) => !deletedLinks.has(l.id)).slice(0, account.few ? 1 : undefined)
  return page(kind ? live.filter((l) => l.kind === kind) : live, query)
})
mock('POST', 'me/links', ({ body }) => {
  const b = body as MockLinkBody
  if (!/^https?:\/\/[^\s@]+$/.test(b.url)) return { status: MOCK_HTTP_STATUS.invalid, body: { error: { code: MOCK_ERROR_CODE.validation, message: MOCK_CHAT_COPY.linkInvalid } } }
  const kind = b.kind ?? kindOf(b.url)
  const link: UserLink = {
    id: `l${Date.now()}`, kind, url: b.url, title: b.title ?? b.url.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    status: kind === 'job' ? 'READING' : null, fitCount: 0, aiRead: !!b.aiRead, createdAt: new Date().toISOString(),
  }
  links.unshift(link)
  return { status: MOCK_HTTP_STATUS.created, body: { data: link } }
})
mock('DELETE', 'me/links/:id', ({ params }) => {
  if (!links.some((l) => l.id === params.id) || deletedLinks.has(params.id!)) return linkNotFound
  deletedLinks.add(params.id!)
})
mock('POST', 'me/links/:id/restore', ({ params }) => {
  const link = links.find((l) => l.id === params.id)
  if (!link) return linkNotFound
  deletedLinks.delete(link.id)
  return { data: link }
})

mock('GET', 'chat/docs', () => ({ data: account.few ? docs.filter((d) => d.id === 'd2' || d.id === 'd4') : docs }))
const account: MockAccount = { ultra: false, spent: false, few: false, closed: false }
export const setAccount = (next: Partial<MockAccount>) => {
  Object.assign(account, next)
}
mock('GET', 'chat/account', () => {
  const total = account.ultra ? MOCK_CHAT_CREDITS.ultraTotal : MOCK_CHAT_CREDITS.proTotal
  const used = account.spent ? total : account.ultra ? MOCK_CHAT_CREDITS.ultraUsed : MOCK_CHAT_CREDITS.proUsed
  const now = new Date()
  return { data: { plan: account.ultra ? 'ULTRA' : 'PRO', credits: { used, total }, ...(account.closed ? { paymentsEnabled: false } : {}), creditsRefillAt: new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString(), usageByBot: account.spent ? MOCK_CHAT_USAGE.spent : MOCK_CHAT_USAGE.byBot } }
})

mock('GET', 'chat/quick-starts/:key', ({ params }) => ({ data: MOCK_QUICK_STARTS[params.key!] ?? { items: [] } }))

