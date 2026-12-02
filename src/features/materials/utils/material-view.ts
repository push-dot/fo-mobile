import { EMPLOYMENT_TYPES } from '@push/api-client'
import { fileSize } from '@push/shared'
import type { BotId, BotRef } from '@/features/bots'
import { formatTime, isXlBoardText } from '@/shared/utils'
import { docPath, postingPath, pushDocPath } from '@/shared/navigation/routes'
import { DELETE_COPY, FACT_LABEL, LINK_LABEL, MATERIAL_KINDS, MATERIALS_MODAL_ROUTE, NOUN, ROW_COPY, SEARCH_EMPTY_COPY, WEB_URL } from '../constants'
import type { Fact, ListRow, ListSize, ListView, MadeBy, Material, MaterialFactFns, MaterialKind, MaterialOf, MaterialRouteFns, MaterialsQueryState, MaterialTab, MaterialTarget, NavState, SendContext } from '../types'
import { daysBetween, hasBatchim, hostOf, materialTitle, monthDay } from './material-row'

const C = ROW_COPY
const F = FACT_LABEL

export const isMaterialKind = (value: string | undefined): value is MaterialKind => MATERIAL_KINDS.includes(value as MaterialKind)

export const listSizeOf = (fontScale: number): ListSize => (isXlBoardText(fontScale) ? 'large' : 'normal')

export const inMaterialsModal = (state: NavState) => state.routes.some((r, i) => i < state.index && r.name === MATERIALS_MODAL_ROUTE)

export const isWebUrl = (url: string) => WEB_URL.test(url)

export const listView = (list: MaterialsQueryState, tab: MaterialTab, q: string): ListView => {
  if (!list.data) return { state: list.isError ? 'error' : 'loading' }
  const rows = list.data.sections.flatMap((s): ListRow[] =>
    s.items.length === 0
      ? []
      : [{ type: 'section', key: s.section, section: s.section, count: list.data!.counts[s.section] }, ...s.items.map((m): ListRow => ({ type: 'material', key: `${m.kind}:${m.id}`, material: m }))],
  )
  if (rows.length > 0) return { state: 'list', rows }
  return { state: 'empty', empty: q.trim() ? 'search' : tab }
}

export const searchEmptyTitle = (q: string) => {
  const word = q.trim()
  const S = SEARCH_EMPTY_COPY
  return `${S.open}${word}${S.close}${hasBatchim(word) ? S.and : S.andVowel}${S.tail}`
}

export const sendContextOf = (forBot: string | undefined): SendContext => (forBot ? { from: 'bot', botId: forBot as BotId } : { from: 'home' })

const botName = (bot: BotRef) => (bot.kind === 'push' ? bot.name : `${bot.name}${C.botSuffix}`)

const madeByFact = (madeBy: MadeBy): string | null => (madeBy.by === 'user' ? C.byUser : madeBy.bot && botName(madeBy.bot))

const deadlineFact = (m: MaterialOf<'posting'>, now: Date): string => {
  if (m.deadline === null) return C.alwaysOpen
  const left = daysBetween(now, m.deadline)
  return m.closed || left < 0 ? `${monthDay(m.deadline)}${C.closed}` : `${monthDay(m.deadline)} ${C.dDay}${left}${C.closeParen}`
}

const careerOf = (min: number | null, max: number | null): string | null => {
  if (min === null && max === null) return null
  if (!min && !max) return C.newcomer
  return max ? `${min ?? 0}–${max}${C.years}` : `${min}${C.yearsOrMore}`
}

const facts = (rows: [string, string | null][]): Fact[] => rows.flatMap(([label, value]) => (value ? [{ label, value }] : []))

const edited = (d: Date) => `${monthDay(d)} ${formatTime(d)}`

const FACTS: MaterialFactFns = {
  file: (m, usedBy) =>
    facts([
      [F.kind, [m.pages === null ? null : `${m.pages}${C.pages}`, fileSize(m.bytes)].filter(Boolean).join(C.joiner)],
      [F.madeAt, madeByFact(m.madeBy)],
      [F.edited, edited(m.updatedAt)],
      [F.usedIn, usedBy.map(botName).join(', ')],
    ]),
  document: (m, usedBy) =>
    facts([
      [F.kind, C.pushProfile],
      [F.madeAt, madeByFact(m.madeBy)],
      [F.edited, edited(m.updatedAt)],
      [F.usedIn, usedBy.map(botName).join(', ')],
    ]),
  posting: (m, _usedBy, now) =>
    facts([
      [F.deadline, deadlineFact(m, now)],
      [F.career, [careerOf(m.careerMin, m.careerMax), EMPLOYMENT_TYPES.find((t) => t.key === m.employmentType)?.label ?? null].filter(Boolean).join(C.joiner)],
      [F.location, m.location],
      [F.bookmark, monthDay(m.bookmarkedAt)],
    ]),
  link: (m) =>
    facts([
      [F.address, hostOf(m.url)],
      [F.kind, LINK_LABEL[m.linkKind]],
      [F.added, monthDay(m.addedAt)],
    ]),
}

export const detailFacts = (m: Material, usedBy: BotRef[], now: Date): Fact[] => (FACTS[m.kind] as (m: Material, u: BotRef[], n: Date) => Fact[])(m, usedBy, now)

export const detailTitle = (m: Material) => (m.kind === 'link' ? m.title : materialTitle(m))

export const deleteCopy = (m: Material) => {
  const title = detailTitle(m)
  const noun = NOUN[m.kind]
  const D = DELETE_COPY
  return {
    title: `${D.open}${title}${D.close}${hasBatchim(title) ? D.object : D.objectVowel}${D.ask}`,
    body: D.body,
    done: `${noun}${D.done}`,
    failed: `${noun}${D.failed}`,
  }
}

const ROUTES: MaterialRouteFns = {
  link: (m) => ({ kind: 'url', url: m.url }),
  posting: (m) => ({ kind: 'route', path: postingPath(m.id) }),
  document: (m) => ({ kind: 'route', path: pushDocPath(m.id) }),
  file: (m) => ({ kind: 'route', path: docPath(m.id) }),
}

export const materialTarget = (m: Material): MaterialTarget => (ROUTES[m.kind] as (m: Material) => MaterialTarget)(m)
