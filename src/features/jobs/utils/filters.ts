import { withDeadlineWindow } from '@push/api-client'
import { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES } from '@/shared/i18n'
import { COUNT_LOCALE, FILTER_KEYS, FILTER_TITLES, MAX_REGIONS, MORE_SUFFIX, TITLE_JOINER } from '../constants'
import type { CountTemplate, FilterKey, Filters, LabeledOption, SectionKind } from '../types'

export const isEmpty = (f: Filters) => Object.values(f).every((v) => v.length === 0)

export const sectionFilters = (kind: SectionKind) => withDeadlineWindow({ sort: kind })

export const filterKindOf = (value: string | undefined): FilterKey | null => (FILTER_KEYS.includes(value as FilterKey) ? (value as FilterKey) : null)

const labelsOf = <K extends string>(list: LabeledOption<K>[], keys: K[]) =>
  list.filter((x) => keys.includes(x.key)).map((x) => x.label)

const SELECTED: Record<FilterKey, (f: Filters) => string[]> = {
  category: (f) => labelsOf(JOB_CATEGORIES, f.category),
  skills: (f) => f.skills,
  careerYears: (f) => labelsOf(CAREER_YEARS, f.careerYears),
  location: (f) => f.location,
  employmentType: (f) => labelsOf(EMPLOYMENT_TYPES, f.employmentType),
}

export const chipText = (key: FilterKey, f: Filters): string => {
  const selected = SELECTED[key](f)
  if (selected.length === 0) return FILTER_TITLES[key]
  if (selected.length === 1) return `${FILTER_TITLES[key]}${TITLE_JOINER}${selected[0]}`
  return `${selected[0]}${MORE_SUFFIX}${selected.length - 1}`
}

export const sidoOf = (location: string) => location.split(' ')[0]!

const withRegion = (list: string[], value: string) => {
  const sido = sidoOf(value)
  const whole = value === sido
  return [...list.filter((x) => (whole ? sidoOf(x) !== sido : x !== sido)), value]
}

export const toggleRegion = (list: string[], value: string): string[] => {
  if (list.includes(value)) return list.filter((x) => x !== value)
  const next = withRegion(list, value)
  return next.length > MAX_REGIONS ? list : next
}

export const formatCount = (n: number) => n.toLocaleString(COUNT_LOCALE)

export const countLabel = (template: CountTemplate, count: string) => `${template.head}${count}${template.tail}`
