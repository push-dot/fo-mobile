import { REVIEW_DATE_RANGE, REVIEW_MARK, REVIEW_UNIT } from '../constants'
import type { DiffLine, ReviewPart, ReviewRow, TextSpan } from '../types'

const NUM = `\\d[\\d,.]*\\s?${REVIEW_UNIT}?`
const CHANGED_NUMBER = new RegExp(`${NUM}(?:\\s?→\\s?${NUM})?`, 'g')

const WORD = /[^\s·]+/g

const lcsLength = (a: string[], b: string[]) => {
  const row = new Array<number>(b.length + 1).fill(0)
  for (const x of a) {
    let diag = 0
    for (let j = 1; j <= b.length; j++) {
      const up = row[j]!
      row[j] = x === b[j - 1] ? diag + 1 : Math.max(up, row[j - 1]!)
      diag = up
    }
  }
  return row[b.length]!
}

const movedWords = (text: string, before: string) => {
  const now: string[] = text.match(WORD) ?? []
  const old: string[] = before.match(WORD) ?? []
  const common = lcsLength(old, now)
  if (common * 2 < Math.min(now.length, old.length)) return new Set<string>()
  return new Set(now.filter((w) => old.includes(w) && lcsLength(old.filter((o) => o !== w), now.filter((n) => n !== w)) === common))
}

export const strongParts = (text: string, before?: string): ReviewPart[] => {
  if (!before) return [{ text }]
  const marks: TextSpan[] = []
  for (const m of text.matchAll(CHANGED_NUMBER)) {
    const shown = m[0].trimEnd()
    const prev = text[m.index - 1]
    const moved = shown.includes('→') || new RegExp(`${REVIEW_UNIT}$`).test(shown)
    if (moved && !(prev && /[A-Za-z0-9.]/.test(prev)) && !before.includes(shown)) marks.push({ start: m.index, end: m.index + shown.length })
  }
  const moved = movedWords(text, before)
  for (const m of text.matchAll(WORD)) if (moved.has(m[0])) marks.push({ start: m.index, end: m.index + m[0].length })
  marks.sort((x, y) => x.start - y.start)
  const parts: ReviewPart[] = []
  let at = 0
  for (const { start, end } of marks) {
    if (start < at) continue
    if (start > at) parts.push({ text: text.slice(at, start) })
    parts.push({ text: text.slice(start, end), strong: true })
    at = end
  }
  if (at < text.length) parts.push({ text: text.slice(at) })
  return parts.length ? parts : [{ text }]
}

export const reviewRows = (lines: readonly DiffLine[]): ReviewRow[] => {
  const rows: ReviewRow[] = []
  for (const line of lines) {
    const sign = line.sign === '~' ? '+' : line.sign
    for (const raw of line.text.split('\n')) {
      const trimmed = raw.trim()
      if (!trimmed) continue
      const text = trimmed.replace(/\*\*/g, '')
      const prev = rows.at(-1)
      if (text.startsWith(REVIEW_MARK.section)) rows.push({ kind: 'section', sign, parts: [{ text: text.slice(REVIEW_MARK.section.length).trim() }] })
      else if (text.startsWith(REVIEW_MARK.title)) rows.push({ kind: 'title', sign, parts: [{ text: text.slice(REVIEW_MARK.title.length).trim() }] })
      else {
        const body = text.replace(/^[-•]\s+/, '')
        const role = REVIEW_DATE_RANGE.exec(body)
        if (role?.[1]) rows.push({ kind: 'role', sign, parts: [{ text: role[1] }], date: role[2] })
        else if (prev?.kind === 'title' && sign === '') rows.push({ kind: 'headline', sign, parts: [{ text: body }] })
        else rows.push({ kind: 'text', sign, parts: [{ text: body }] })
      }
    }
  }
  return rows.map((row, i) => (row.kind === 'text' && row.sign === '+' ? { ...row, parts: strongParts(row.parts[0]!.text, removedBefore(rows, i)) } : row))
}

const removedBefore = (rows: ReviewRow[], i: number) => {
  let at = i
  while (at > 0 && rows[at - 1]!.sign === '+') at--
  const removed: string[] = []
  while (at > 0 && rows[at - 1]!.sign === '-') removed.unshift(rows[--at]!.parts.map((p) => p.text).join(''))
  return removed.join(' ')
}

