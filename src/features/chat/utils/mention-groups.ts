import { displayName } from '@/shared/utils'
import { BYTES_PER_KB, LINK_KIND_LABEL, MENTION_GROUP_TITLES, SIZE_UNIT_KB } from '../constants'
import { ago } from './ago'
import { docAiSub, linkMentionSub } from './copy'
import type { ChatDoc, MentionGroup, MentionSources } from '../types'

const docSub = (d: ChatDoc, now: number) => (d.aiMade ? docAiSub(ago(d.createdAt, now)) : `${ago(d.createdAt, now)} · ${Math.round(d.size / BYTES_PER_KB)}${SIZE_UNIT_KB}`)

export const mentionGroups = (src: MentionSources, now: number): MentionGroup[] => [
  {
    title: MENTION_GROUP_TITLES.jobs,
    items: src.postings.map((p) => ({ id: p.id, kind: 'job' as const, title: p.title, sub: `${p.company} · ${p.location}`, tag: p.company.slice(0, 1) })),
  },
  {
    title: MENTION_GROUP_TITLES.docs,
    items: src.docs.map((d) => ({ id: d.id, kind: 'doc' as const, title: displayName(d.fileName), sub: docSub(d, now) })),
  },
  {
    title: MENTION_GROUP_TITLES.links,
    items: src.links.map((l) => ({ id: l.id, kind: 'link' as const, title: l.title, sub: linkMentionSub(LINK_KIND_LABEL[l.kind], l.url) })),
  },
]
