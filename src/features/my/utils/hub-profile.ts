import { HUB_SECTION_ALIASES, HUB_SECTION_ORDER, ISO_DATE } from '../constants'
import type { DocLine, DocNode, DocSection as Section, HubProfile } from '../types'

const nodeText = (node: DocNode): string =>
  (typeof node.text === 'string' ? node.text : '') +
  (Array.isArray(node.content) ? node.content.map((child) => nodeText(child as DocNode)).join('') : '')

const docLines = (content: unknown) => {
  const lines: DocLine[] = []
  const visit = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(visit)
    const typed = node as DocNode
    if (typed.type === 'heading' || typed.type === 'paragraph' || typed.type === 'listItem') {
      lines.push({ heading: typed.type === 'heading', text: nodeText(typed).trim() })
      return
    }
    visit(typed.content)
  }
  visit(content)
  return lines
}

const sectionOf = (label: string): Section => {
  const key = label.trim().replace(/[:：]\s*$/, '').toLowerCase()
  return HUB_SECTION_ORDER.find((section) => HUB_SECTION_ALIASES[section].some((k) => k === key)) ?? 'skip'
}

const careerOf = (line: string) => {
  const [company = '', role = '', start = '', end = '', description = ''] = line.split('|').map((part) => part.trim())
  if (!company || !role) return { company: line.trim(), role: line.trim(), startedOn: null, endedOn: null, description: '' }
  return {
    company,
    role,
    startedOn: ISO_DATE.test(start) ? start : null,
    endedOn: ISO_DATE.test(end) ? end : null,
    description,
  }
}

export const hubProfile = (content: unknown): HubProfile => {
  const buckets: Record<Exclude<Section, 'skip'>, string[]> = { headline: [], intro: [], careers: [], skills: [] }
  let current: Section = 'intro'
  for (const line of docLines(content)) {
    if (line.heading) {
      current = sectionOf(line.text)
      continue
    }
    const text = line.text.replace(/^•\s*/, '').trim()
    if (text && current !== 'skip') buckets[current].push(text)
  }
  return {
    headline: buckets.headline.join('\n'),
    intro: buckets.intro.join('\n'),
    careers: buckets.careers.map(careerOf),
    skills: buckets.skills.flatMap((line) => line.split(/[,·\u3001]/)).map((skill) => skill.trim()).filter(Boolean),
  }
}
