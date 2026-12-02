import { searchHangul } from '@push/shared'
import { MENTION_LIST } from '../constants'
import type { MentionGroup } from '../types'

export const mentionQuery = (text: string): string | null => {
  const m = text.match(/(?:^|\s)@([^\s@]*)$/)
  return m ? m[1]! : null
}

export const insertMention = (text: string, title: string) => text.replace(/@([^\s@]*)$/, `@${title} `)

export const filterMentions = (groups: MentionGroup[], query: string) =>
  groups
    .map((g) => {
      const hits = new Set(searchHangul(g.items, query, (i) => [i.title, i.sub]).map(({ item }) => item))
      return { title: g.title, items: g.items.filter((i) => hits.has(i)) }
    })
    .filter((g) => g.items.length > 0)

export const mentionMaxHeight = (windowHeight: number, insetTop: number, below: number) => Math.max(MENTION_LIST.minHeight, windowHeight - insetTop - below - MENTION_LIST.reserve)

export const startMention = (text: string) => (text && !/\s$/.test(text) ? `${text} @` : `${text}@`)
