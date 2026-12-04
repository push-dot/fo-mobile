import { stageBadge, type BillingStatus, type BotContract, type ChatIntent, type Posting, type StreamEvent } from '@push/api-client'
import { brandColor, cardCareerLabel } from '@push/shared'
import { stageSolid } from '@/features/my'
import { givenName, timeAgo } from '@/shared/utils'
import { palette } from '@/theme/tokens'
import { lazyIterable, tapIterable } from '@/shared/infrastructure/lazy-iterable'
import { COUNT_UNIT, MICRO_CREDITS_PER_CREDIT, NON_BOT_INTENTS, PROFILE_SAVED, PROFILE_UPDATE_TOOL, QS_ACTIVE_STAGES, QS_DATA_COPY, QS_HUB_PARTS, QS_PRESELECT_STAGES } from '../constants'
import type { ChatEvent, ChatState, OlderTurns, OpenedChat, QsSources, SeqMark, StreamEnd, Account, CancelledFrame, ChatDoc, DoneFrame, LiveTurn, NoticeFrame, QsData, QsItem, QsSegment, ResolveRun, SendRun, SourceDocInput, StatusFrame, StreamFrame, StreamState, TypedFrame } from '../types'
import { applyEvent, emptyChat } from '../utils/reducer'
import { noticeOf } from '../utils/notices'
import { errorReason, errorText } from '../utils/stream'
import { pausedOn, runItems } from '../utils/surface'
import { LOCALE } from '@/shared/i18n'

const detailRecord = (value: unknown): Record<string, unknown> | undefined =>
  value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : undefined

export const mapEvent = (ev: StreamEvent, turn?: string, at?: number): ChatEvent[] => {
  switch (ev.type) {
    case 'token':
      return [{ type: 'token', text: ev.text }]
    case 'status': {
      const card = (ev as StatusFrame).phase === 'waiting' ? (ev as StatusFrame).cardId : undefined
      return [{ type: 'status', verbs: [ev.text] }, ...(card ? [{ type: 'wait' as const, surfaceId: card }] : [])]
    }
    case 'a2ui':
      return [{ type: 'surface', id: ev.surfaceId, kind: ev.kind, messages: ev.messages }]
    case 'tool': {
      const error = ev.state === 'err' && typeof ev.result?.error === 'string' ? ev.result.error : undefined
      const changeId = ev.name === PROFILE_UPDATE_TOOL && ev.state === 'ok' && typeof ev.result?.changeId === 'string' ? ev.result.changeId : undefined
      const line: ChatEvent[] = changeId ? [{ type: 'agentText', id: `undo-${changeId}`, text: PROFILE_SAVED, undo: changeId }] : []
      return [
        {
          type: 'tool',
          id: `tool-${ev.name}`,
          name: ev.name,
          action: ev.summary,
          state: ev.state,
          error,
          ...(ev.target ? { target: ev.target } : {}),
          ...(ev.resultLine ? { result: ev.resultLine } : {}),
          ...(ev.extra?.length ? { extra: ev.extra } : {}),
          ...(ev.warning ? { warning: ev.warning } : {}),
        },
        ...line,
      ]
    }
    case 'think':
      return [{ type: 'think', id: `think-${ev.seq ?? ev.phase ?? '0'}`, seconds: ev.seconds }]
    case 'file':
      return [{ type: 'file', id: `file-${ev.fileId}`, name: ev.name, url: ev.downloadUrl, preview: true }]
    case 'error': {
      const details = detailRecord(ev.error.details)
      const retry = details?.retryAfterSec
      const sec = typeof retry === 'number' ? retry : undefined
      const reason = errorReason(ev.error.code, details?.reason)
      return [{ type: 'error', id: `err-${ev.seq ?? at}`, text: errorText(ev.error.code, sec, details?.reason), code: ev.error.code, ...(reason ? { reason } : {}) }]
    }
    case 'cancelled':
      return [{ type: 'stop', resumable: (ev as CancelledFrame).resumable === true, ...(turn ? { turn } : {}) }]
    case 'done': {
      const sources = (ev as DoneFrame).sources
      return [...(sources?.length ? [{ type: 'sources' as const, sources }] : []), { type: 'done', at: 0, awaiting: ev.awaiting }]
    }
    default: {
      const notice = (ev as TypedFrame).type === 'notice' ? noticeOf(ev as NoticeFrame) : null
      return notice ? [notice] : []
    }
  }
}

export const botIntent = (intent?: ChatIntent): BotContract.Intent | undefined =>
  intent && !NON_BOT_INTENTS.has(intent) ? (intent as BotContract.Intent) : undefined

export const attachmentsOf = (run: SendRun): BotContract.AttachmentRef[] => [
  ...(run.context?.documentId ? [{ kind: 'document' as const, id: run.context.documentId }] : []),
  ...(run.context?.materials ?? []),
  ...(run.context?.evidenceIds ?? []).map((id) => ({ kind: 'file' as const, id })),
]

export const toSendBody = (run: SendRun): BotContract.SendBody => {
  const intent = botIntent(run.intent)
  const attachments = attachmentsOf(run)
  return {
    text: run.text ?? '',
    ...(intent ? { intent } : {}),
    ...(attachments.length ? { attachments } : {}),
  }
}

export const toAnswerBody = ({ optionId, optionIds }: ResolveRun['resolve']): BotContract.CardAnswerBody =>
  optionIds?.length ? { optionId, optionIds } : { optionId }

export const chatDocFromSource = (s: SourceDocInput): ChatDoc => ({
  id: s.id,
  fileName: s.fileName,
  size: s.size,
  createdAt: s.createdAt ?? new Date().toISOString(),
  aiMade: s.origin === 'AI',
})

const credits = (micro: number) => Math.round(micro / MICRO_CREDITS_PER_CREDIT)

export const accountFromBilling = (b: BillingStatus): Account => {
  const total = credits(b.monthlyMicroCredits)
  return {
    plan: b.plan ?? 'FREE',
    credits: total > 0 ? { used: credits(b.spentMicroCredits), total } : null,
    paymentsEnabled: b.paymentsEnabled,
    creditsRefillAt: b.creditsRefillAt,
  }
}

const job = (p: Pick<Posting, 'id' | 'company' | 'title'>, extra: Partial<QsItem> = {}): QsItem => ({
  id: p.id,
  over: p.company,
  title: p.title,
  logo: { text: [...p.company][0] ?? '', color: brandColor(p.company) },
  ...extra,
})
const person = (id: string, name: string, extra: Partial<QsItem> = {}): QsItem => ({
  id,
  title: name,
  avatar: { text: givenName(name), color: palette.light.t1 },
  ...extra,
})

const where = (p: Posting) => [p.location, cardCareerLabel(p, LOCALE)].filter(Boolean).join(' · ')

const segmented = (first: string, items: QsItem[], second?: QsSegment): QsData =>
  second
    ? { segments: [first, second.label], items: [...items, ...second.items.map((it) => ({ ...it, seg: 1 }))], empty: [undefined, second.empty] }
    : { items }

const fitData = (s: QsSources): QsData => {
  const items = (s.bookmarks ?? []).map((p, i) => job(p, { sub: where(p), selected: i === 0 }))
  const recent = s.recent && { label: QS_DATA_COPY.recent, items: s.recent.map((p) => job(p, { sub: where(p) })), empty: QS_DATA_COPY.recentEmpty }
  return { doc: s.doc, ...segmented(`${QS_DATA_COPY.bookmarks} ${items.length}`, items, recent) }
}

const QS_DATA: Record<string, (s: QsSources, now: Date) => QsData> = {
  gap: fitData,
  fit: fitData,
  boost: (s) => ({ doc: s.doc, items: (s.bookmarks ?? []).map((p, i) => job(p, { sub: where(p), selected: i === 0 })) }),
  status: (s) => {
    const all = (s.applications ?? []).map((a) => ({
      active: QS_ACTIVE_STAGES.has(a.stage),
      item: job({ id: a.id, company: a.company, title: a.title }, { badge: { label: stageBadge(a.stage), solid: stageSolid(a.stage) }, selected: QS_PRESELECT_STAGES.has(a.stage) }),
    }))
    const active = all.filter((x) => x.active).map((x) => x.item)
    return { segments: [`${QS_DATA_COPY.active} ${active.length}`, `${QS_DATA_COPY.all} ${all.length}`], items: [...active, ...all.map((x) => ({ ...x.item, seg: 1 }))] }
  },
  reply: (s, now) => ({
    items: (s.offers ?? [])
      .filter((o) => o.status === 'SENT' || o.status === 'READ')
      .map((o) =>
        person(o.id, o.sender.displayName, {
          sub: o.posting ? `${o.posting.company} · ${o.posting.title}` : '',
          badge: o.status === 'SENT' ? { label: QS_DATA_COPY.newOffer } : undefined,
          meta: timeAgo(o.createdAt, now),
          body: o.message,
        }),
      ),
  }),
  coffee: (s) => {
    const follows = (s.follows ?? []).map((p, i) => person(p.userId, p.displayName, { sub: p.headline, selected: i === 0 }))
    const hub = s.recommended && { label: QS_DATA_COPY.hub, items: s.recommended.map((p) => person(p.userId, p.displayName, { sub: p.headline })), empty: QS_DATA_COPY.hubEmpty }
    return segmented(`${QS_DATA_COPY.following} ${follows.length}`, follows, hub)
  },
  hub: (s) => ({
    doc: s.doc,
    items: [
      { ...QS_HUB_PARTS.headline, selected: true },
      { ...QS_HUB_PARTS.intro, selected: true },
      { ...QS_HUB_PARTS.careers, sub: s.profile?.careers && COUNT_UNIT.cases(s.profile.careers.length) },
      { ...QS_HUB_PARTS.skills, sub: s.profile?.skills && COUNT_UNIT.items(s.profile.skills.length) },
    ],
  }),
  calendar: () => ({ items: [] }),
}

export const quickStartFrom = (key: string, s: QsSources, now: Date): QsData => QS_DATA[key]?.(s, now) ?? { doc: s.doc, items: [] }

const turnOf = (ev: StreamFrame) => (typeof ev.turn === 'string' ? ev.turn : undefined)

export const fromStream = (
  first: AsyncIterable<StreamFrame>,
  resume: (after?: number) => AsyncIterable<StreamFrame>,
  end?: StreamEnd,
  open?: string,
  now?: () => number,
): AsyncIterable<ChatEvent> =>
  lazyIterable<ChatEvent>(() => {
    const mark = (reason: StreamEnd['reason']) => {
      if (end) end.reason = reason
    }
    const st: StreamState = {
      source: first[Symbol.asyncIterator](),
      piece: open ?? null,
      got: false,
      ended: false,
    }
    return {
      step: async (emit) => {
        if (st.ended) {
          mark('terminal')
          await st.source.return?.()
          return false
        }
        const next = await st.source.next()
        if (next.done) {
          if (!st.got) {
            mark('reattach-empty')
            return false
          }
          if (st.seq === undefined) {
            mark('no-seq')
            return false
          }
          st.source = resume(st.seq)[Symbol.asyncIterator]()
          st.got = false
          return true
        }
        const ev = next.value
        st.got = true
        if (ev.seq !== undefined) st.seq = ev.seq
        const turn = turnOf(ev)
        if (ev.type === 'token' && turn && ev.seq !== undefined && ev.text !== undefined) {
          if (!st.piece?.startsWith(`${turn}:`)) {
            st.piece = `${turn}:${ev.seq}`
            emit({ type: 'agentText', id: st.piece, text: ev.text })
          } else emit({ type: 'token', text: ev.text })
        } else {
          if (ev.type !== 'status') st.piece = null
          mapEvent(ev as StreamEvent, turn, now?.()).forEach(emit)
        }
        if (ev.type === 'done' || ev.type === 'error' || ev.type === 'cancelled') st.ended = true
        return true
      },
      close: () => st.source.return?.(),
    }
  })

export const remember = <T extends SeqMark>(source: AsyncIterable<T>, seen: SeqMark): AsyncIterable<T> =>
  tapIterable(source, (ev) => {
    if (typeof ev.seq === 'number') seen.seq = ev.seq
  })

export const openPieceId = (turns: BotContract.Turn[], live?: LiveTurn | null) => {
  if (!live) return undefined
  const t = turns.find((turn) => turn.id === live.turnId)
  if (!t) return undefined
  let piece: string | undefined
  let open = false
  for (const ev of t.events) {
    if (ev.seq > live.lastSeq) break
    if (ev.type === 'token') {
      if (!open) piece = `${t.id}:${ev.seq}`
      open = true
      continue
    }
    if (ev.type === 'status') continue
    open = false
    piece = undefined
  }
  return open ? piece : undefined
}

export const restoreBotTurns = (turns: BotContract.Turn[], live?: LiveTurn | null): ChatState => {
  let s = emptyChat
  const put = (e: ChatEvent) => {
    s = applyEvent(s, e)
  }
  const ordered = [...turns].reverse()
  let runAfter: string | null = null
  let named: string | null = null
  for (const t of ordered) {
    runAfter = s.items.at(-1)?.id ?? null
    named = null
    if (t.user?.text) put({ type: 'user', id: t.user.messageId, text: t.user.text })
    let piece: string | null = null
    const events = t.id === live?.turnId ? t.events.filter((ev) => ev.seq <= live.lastSeq) : t.events
    for (const ev of events) {
      if (ev.type === 'token') {
        if (!piece) {
          piece = `${t.id}:${ev.seq}`
          put({ type: 'agentText', id: piece, text: ev.text })
        } else put({ type: 'token', text: ev.text })
        continue
      }
      if (ev.type === 'status') {
        for (const e of mapEvent(ev as StreamEvent, t.id)) if (e.type === 'wait') named = e.surfaceId
        continue
      }
      piece = null
      for (const e of mapEvent(ev as StreamEvent, t.id)) put(e)
    }
    if (t.assistant?.sources.length) put({ type: 'sources', sources: t.assistant.sources })
  }
  const newest = turns[0]
  const waiting = newest && newest.status !== 'FAILED' && newest.status !== 'CANCELLED' ? pausedOn(runItems(s.items, runAfter), named) : null
  return { ...s, working: null, runStartedAt: null, waiting, awaiting: null, runAfter }
}

export const openedChat = (page: BotContract.Transcript): OpenedChat => ({
  chat: restoreBotTurns(page.data, page.live),
  cursor: page.page.nextCursor,
  live: page.live ? { after: page.live.lastSeq, piece: openPieceId(page.data, page.live) } : null,
})

export const olderTurns = (page: BotContract.Transcript): OlderTurns => ({ items: restoreBotTurns(page.data).items, nextCursor: page.page.nextCursor })
