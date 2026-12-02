import type { Career } from '@push/api-client'
import { CAREER_COPY } from '../constants'
import type { CareerDraft } from '../types'
import { careerPeriod } from './career-period'
import { parseYm } from './parse-ym'

export const careerDraftKey = (seq: number) => `career-${seq}`

export const toCareerDraft = (c: Career, key: string): CareerDraft => ({
  key,
  company: c.company,
  role: c.role,
  start: c.startedOn.replace('-', '.'),
  end: c.endedOn?.replace('-', '.') ?? '',
  current: !c.endedOn,
  description: c.description,
  saved: { head: `${c.company} · ${c.role}`, period: careerPeriod(c) },
})

export const emptyCareerDraft = (key: string): CareerDraft => ({ key, company: '', role: '', start: '', end: '', current: true, description: '' })

export const toCareer = (d: CareerDraft): Career | null => {
  const startedOn = parseYm(d.start)
  const endedOn = d.current ? null : parseYm(d.end)
  if (!d.company.trim() || !d.role.trim() || !startedOn || (!d.current && !endedOn)) return null
  return {
    company: d.company.trim(),
    role: d.role.trim(),
    startedOn,
    endedOn,
    description: d.description.trim(),
  }
}

export const careerDraftHead = (d: CareerDraft) => d.saved?.head ?? `${d.company || CAREER_COPY.newCareer}${d.role ? ` · ${d.role}` : ''}`

export const careerDraftPeriod = (d: CareerDraft) => {
  if (d.saved) return d.saved.period
  const start = parseYm(d.start)
  const end = d.current ? null : parseYm(d.end)
  return start && (d.current || end) ? careerPeriod({ startedOn: start, endedOn: end }) : null
}
