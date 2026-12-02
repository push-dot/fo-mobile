import type { BotContract } from '@push/api-client'
import { fixtureOf } from './bots'
import { MATERIALS_COPY } from './constants'
import { mock } from './server'
import type { MockLinkKind as LinkKind, MockMaterial as Material, MockMaterialKey, MockMaterialKind as Kind, MockMaterialSection as Section } from './types'


const MOA: BotContract.BotRef = { id: 'b-moa', kind: 'company', displayName: MATERIALS_COPY.bots.moa, color: 'teal' }
const DOTORI: BotContract.BotRef = { id: 'b-dotori', kind: 'company', displayName: MATERIALS_COPY.bots.dotori, color: 'amber' }
const PUSH: BotContract.BotRef = { id: 'b-push', kind: 'push', displayName: 'Push Bot', color: null }
const NURI_LONG: BotContract.BotRef = { id: 'b-nuri', kind: 'company', displayName: MATERIALS_COPY.bots.nuriLong, color: 'pink' }

const KB = 1000
const PDF = 'application/pdf'

const pdf = (id: string, title: string, updatedAt: string, createdBy: BotContract.BotRef | null, size = 240 * KB, pageCount: number | null = 1): Material => ({
  kind: 'file', id, title, mimeType: PDF, size, pageCount, origin: createdBy ? 'AI' : 'UPLOAD', createdBy, updatedAt,
})

const DAY = 86_400_000
const dayIn = (days: number) => {
  const d = new Date(Date.now() + days * DAY)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const bookmark = (id: string, company: string, title: string, deadlineIn: number | null, bookmarkedAt: string, extra: Partial<Material> = {}): Material => ({
  kind: 'posting', id, title, company, deadline: deadlineIn === null ? null : dayIn(deadlineIn), closed: false,
  careerMin: null, careerMax: null, employmentType: null, location: null, bookmarkedAt, ...extra,
} as Material)

const link = (id: string, url: string, linkKind: LinkKind, addedAt: string, title = url, checked: string | null = null): Material => ({
  kind: 'link', id, title, url, host: new URL(url).hostname, linkKind, addedAt, lastCheckedAt: checked, lastCheckOk: checked === null ? null : true,
})

const yesterday = () => new Date(Date.now() - DAY).toISOString()

const docs = (): Material[] => [
  pdf('f0', MATERIALS_COPY.files.f0, '2026-11-05T02:00:00Z', MOA),
  pdf('f1', MATERIALS_COPY.files.f1, '2026-11-02T06:14:00Z', MOA, 312 * KB, 2),
  pdf('f2', MATERIALS_COPY.files.f2, '2026-10-28T02:00:00Z', null),
  pdf('f3', MATERIALS_COPY.files.f3, '2026-10-16T02:00:00Z', PUSH),
  pdf('f4', MATERIALS_COPY.files.f4, '2026-09-30T02:00:00Z', null),
  pdf('f5', MATERIALS_COPY.files.f5, '2026-09-12T02:00:00Z', MOA),
  pdf('f6', MATERIALS_COPY.files.f6, '2026-08-30T02:00:00Z', null),
  pdf('f7', MATERIALS_COPY.files.f7, '2026-08-02T02:00:00Z', null),
  { kind: 'document', id: 'd1', title: MATERIALS_COPY.files.d1, docKind: 'RESUME', origin: 'UPLOAD', createdBy: null, updatedAt: '2026-07-15T02:00:00Z' },
]

const bookmarks = (): Material[] => [
  bookmark('p1', ...MATERIALS_COPY.bookmarks['p1'], 11, '2026-11-01T02:00:00Z', { careerMin: 3, employmentType: 'full_time', location: MATERIALS_COPY.gangnam }),
  bookmark('p3', ...MATERIALS_COPY.bookmarks['p3'], 3, '2026-10-30T02:00:00Z'),
  bookmark('p9', ...MATERIALS_COPY.bookmarks['p9'], null, '2026-10-12T02:00:00Z'),
  bookmark('p-hanbit', ...MATERIALS_COPY.bookmarks['p-hanbit'], 22, '2026-09-28T02:00:00Z'),
  bookmark('p-sodam', ...MATERIALS_COPY.bookmarks['p-sodam'], 21, '2026-09-10T02:00:00Z'),
  bookmark('p14', ...MATERIALS_COPY.bookmarks['p14'], null, '2026-09-03T02:00:00Z'),
]

const links = (): Material[] => [
  link('l1', 'https://github.com/cyjoon68', 'github', '2026-10-03T02:00:00Z', MATERIALS_COPY.links.l1, yesterday()),
  link('l2', 'https://seojun.dev/blog/payment-retry', 'blog', '2026-09-21T02:00:00Z'),
  link('l3', 'https://linkedin.com/in/seojun-kim', 'other', '2026-09-02T02:00:00Z'),
  link('l4', 'https://seojun.dev', 'portfolio', '2026-08-30T02:00:00Z'),
  link('l5', 'https://velog.io/@seojun/kafka-retry', 'blog', '2026-08-11T02:00:00Z'),
  link('l6', 'https://github.com/seojun-kim/pay-gw', 'github', '2026-07-20T02:00:00Z'),
  link('l7', 'https://github.com/seojun-kim/settlement-batch', 'github', '2026-07-02T02:00:00Z'),
  link('l8', 'https://seojun.dev/projects', 'blog', '2026-06-18T02:00:00Z'),
  link('l9', 'https://velog.io/@seojun/spring-batch', 'blog', '2026-06-01T02:00:00Z'),
  link('l10', 'https://careers.moapay.kr/jobs/1182', 'job', '2026-05-20T02:00:00Z'),
]

const longSections = (): Record<Section, Material[]> => ({
  doc: [pdf('f1', MATERIALS_COPY.files.f1Long, '2026-11-02T06:14:00Z', NURI_LONG, 312 * KB, 2), ...docs().filter((m) => m.id !== 'f1')],
  bookmark: [bookmark('p-nuri-senior', ...MATERIALS_COPY.bookmarks['p-nuri-senior'], 21, '2026-11-01T02:00:00Z'), ...bookmarks().slice(1)],
  link: [
    link('l0', 'https://careers.nuricloud.co.kr/jobs/platform-engineering/backend-senior-2026-recruit?utm_source=push&utm_medium=app', 'job', '2026-11-01T02:00:00Z', MATERIALS_COPY.links.l0, yesterday()),
    ...links().slice(0, 9),
  ],
})

const defaults = (): Record<Section, Material[]> => ({ doc: docs(), bookmark: bookmarks(), link: links() })

const keyOf = (m: MockMaterialKey) => `${m.kind}:${m.id}`

const ATTACHED_IN: Record<string, BotContract.BotRef[]> = {
  'file:f1': [DOTORI],
  'file:f2': [MOA],
  'file:f4': [MOA],
  'posting:p1': [MOA],
  'link:l1': [MOA],
  'link:l2': [MOA],
  'link:l3': [MOA],
}

const live = (ref: BotContract.BotRef | null) => (ref && fixtureOf(ref.id) ? ref : null)

const listed = (m: Material): Material => (m.kind === 'file' || m.kind === 'document' ? { ...m, createdBy: live(m.createdBy) } : m)

const usedBy = (m: Material): BotContract.BotRef[] => {
  const maker = m.kind === 'file' || m.kind === 'document' ? live(m.createdBy) : null
  const chats = (ATTACHED_IN[keyOf(m)] ?? []).filter((b) => live(b) && b.id !== maker?.id)
  return maker ? [maker, ...chats] : chats
}

const ONLY_IN_BOT_LIST = new Set(['file:f0'])
const NOT_IN_BOT_LIST = new Set(['file:f5'])

const state = { sections: defaults(), kept: new Set<string>() }

export const setMaterials = (set: 'default' | 'none' | 'long' | Section) => {
  state.sections = set === 'long' ? longSections() : defaults()
  state.kept = new Set()
  if (set === 'none') state.sections = { doc: [], bookmark: [], link: [] }
  else if (set !== 'default' && set !== 'long') state.sections[set] = []
}

export const SECTION_OF: Record<Kind, Section> = { file: 'doc', document: 'doc', posting: 'bookmark', link: 'link' }

const stored = (kind: Kind, id: string) => state.sections[SECTION_OF[kind]].find((m) => m.kind === kind && m.id === id)

export const findMaterial = (kind: Kind, id: string) => {
  const m = stored(kind, id)
  return m && !state.kept.has(keyOf(m)) ? m : undefined
}

const PREVIEW: Record<Section, number> = { doc: 4, bookmark: 3, link: 3 }
const TABS = ['all', 'doc', 'bookmark', 'link'] as const
const Q_MAX = 200

const textOf = (m: Material) => [m.title, m.kind === 'posting' ? m.company : '', m.kind === 'link' ? m.url : ''].join(' ').toLowerCase()

const notFound = () => ({ status: 404, body: { error: { code: 'NOT_FOUND', message: 'resource not found' } } })
const invalid = (field: string, message: string) => ({ status: 400, body: { error: { code: 'VALIDATION_ERROR', message, details: { field } } } })

mock('GET', 'materials', ({ query }) => {
  const tab = query.get('tab') ?? 'all'
  if (!TABS.some((t) => t === tab)) return invalid('tab', 'unknown tab')
  const raw = query.get('q') ?? ''
  if ([...raw].length > Q_MAX) return invalid('q', `q must be at most ${Q_MAX} characters`)
  const q = raw.trim().toLowerCase()
  const address = query.get('bot')
  const bot = address === null ? null : fixtureOf(address)?.bot.id
  if (bot === undefined) return notFound()
  const of = (s: Section) =>
    state.sections[s].filter((m) => !state.kept.has(keyOf(m)) && (!q || textOf(m).includes(q)) && (bot ? !NOT_IN_BOT_LIST.has(keyOf(m)) && usedBy(m).some((b) => b.id === bot) : !ONLY_IN_BOT_LIST.has(keyOf(m)))).map(listed)
  const counts = { doc: of('doc').length, bookmark: of('bookmark').length, link: of('link').length }
  if (tab === 'all') {
    const all: BotContract.MaterialsPage = { counts, sections: (['doc', 'bookmark', 'link'] as const).map((s) => ({ section: s, items: of(s).slice(0, PREVIEW[s]), nextCursor: null })) }
    return { data: all }
  }
  const section = tab as Section
  const limit = Math.min(Number(query.get('limit') ?? 20), 100)
  const start = Number(query.get('cursor') ?? 0)
  const items = of(section)
  const next = start + limit < items.length ? String(start + limit) : null
  const one: BotContract.MaterialsPage = { counts, sections: [{ section, items: items.slice(start, start + limit), nextCursor: next }] }
  return { data: one }
})

const kindOf = (raw: string | undefined): Kind | null => (raw === 'file' || raw === 'document' || raw === 'posting' || raw === 'link' ? raw : null)

mock('GET', 'materials/:kind/:id', ({ params }) => {
  const kind = kindOf(params.kind)
  const m = kind && findMaterial(kind, params.id!)
  if (!m) return notFound()
  const detail: BotContract.MaterialDetail = { ...listed(m), usedBy: usedBy(m) }
  return { data: detail }
})

mock('DELETE', 'materials/:kind/:id', ({ params }) => {
  const kind = kindOf(params.kind)
  const m = kind && stored(kind, params.id!)
  if (!m) return notFound()
  state.kept.add(keyOf(m))
  return undefined
})

mock('POST', 'materials/:kind/:id/restore', ({ params }) => {
  const kind = kindOf(params.kind)
  const m = kind && stored(kind, params.id!)
  if (!m) return notFound()
  state.kept.delete(keyOf(m))
  return { data: listed(m) }
})
