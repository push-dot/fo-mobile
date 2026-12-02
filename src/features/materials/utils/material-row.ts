import type { Attachment } from '@/features/bots'
import { displayName } from '@/shared/utils'
import { BATCHIM, DAY_MS, LINK_LABEL, PROFILE_HOSTS, ROW_COPY, SECTION_OF, SOON_DAYS } from '../constants'
import type { MadeBy, Material, MaterialKind, MaterialRowView, MaterialsPage, MaterialSubFns } from '../types'

const C = ROW_COPY

export const hasBatchim = (word: string) => {
  const code = word.charCodeAt(word.length - 1) - BATCHIM.base
  return code >= 0 && code <= BATCHIM.last && code % BATCHIM.finals !== 0
}

export const monthDay = (d: Date) => `${d.getMonth() + 1}${C.monthSuffix}${d.getDate()}${C.daySuffix}`

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

export const daysBetween = (from: Date, to: Date) => Math.round((startOfDay(to) - startOfDay(from)) / DAY_MS)

export const deadlineLabel = (deadline: Date | null, now: Date): string => {
  if (deadline === null) return C.alwaysOpen
  const left = daysBetween(now, deadline)
  return left >= 0 && left <= SOON_DAYS ? `${C.deadline}${monthDay(deadline)}${C.dDay}${left}${C.closeParen}` : `${C.deadline}${monthDay(deadline)}`
}

export const madeByLabel = (madeBy: MadeBy): string => {
  if (madeBy.by === 'user') return C.byUser
  if (madeBy.bot === null) return C.byBot
  return madeBy.bot.kind === 'push' ? `${madeBy.bot.name}${C.madeSuffix}` : `${madeBy.bot.name}${C.botMadeSuffix}`
}

const bareHost = (url: string) =>
  url
    .trim()
    .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
    .replace(/^[^/?#@]*@/, '')
    .split(/[/?#:]/)[0]!
    .replace(/^www\./i, '')

export const hostOf = (url: string) => {
  const host = bareHost(url)
  if (!PROFILE_HOSTS.has(host.toLowerCase())) return host
  const owner = url.trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^[^/?#]*/, '').split(/[?#]/)[0]!.split('/').find((part) => part !== '')
  return owner === undefined ? host : `${host}/${owner}`
}

export const materialTitle = (m: Material): string =>
  m.kind === 'posting' ? `${m.company}${C.joiner}${m.title}` : m.kind === 'link' ? hostOf(m.url) : m.kind === 'file' ? displayName(m.title) : m.title

const SUB: MaterialSubFns = {
  file: (m) => `${monthDay(m.updatedAt)}${C.joiner}${madeByLabel(m.madeBy)}`,
  document: (m) => `${C.pushProfile}${C.joiner}${monthDay(m.updatedAt)}`,
  posting: (m, now) => `${C.posting}${C.joiner}${deadlineLabel(m.deadline, now)}${C.joiner}${C.bookmark} ${monthDay(m.bookmarkedAt)}`,
  link: (m) => `${C.link}${C.joiner}${LINK_LABEL[m.linkKind]}${C.joiner}${monthDay(m.addedAt)} ${C.added}`,
}

export const materialRow = (m: Material, now: Date): MaterialRowView => ({
  title: materialTitle(m),
  sub: (SUB[m.kind] as (m: Material, now: Date) => string)(m, now),
})

export const toAttachment = (m: Material): Attachment => ({ kind: m.kind, id: m.id, title: materialTitle(m) })

export const totalCount = (counts: MaterialsPage['counts']): number => counts.doc + counts.bookmark + counts.link

export const withoutMaterial = (page: MaterialsPage, kind: MaterialKind, id: string): MaterialsPage => {
  const hit = page.sections.some((s) => s.items.some((m) => m.kind === kind && m.id === id))
  if (!hit) return page
  const section = SECTION_OF[kind]
  return {
    counts: { ...page.counts, [section]: Math.max(0, page.counts[section] - 1) },
    sections: page.sections.map((s) => ({ ...s, items: s.items.filter((m) => !(m.kind === kind && m.id === id)) })),
  }
}
