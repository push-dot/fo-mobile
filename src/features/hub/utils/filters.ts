import type { CareerStatus, JobCategory, Profile, Tenure } from '@push/api-client'
import { CAREER_STATUSES, JOB_CATEGORIES } from '@/shared/i18n'
import { profilePath } from '@/shared/navigation/routes'
import { JOINER, NEWCOMER, TENURE_BUCKET_MAX as MAX, TENURE_CHIPS, TENURE_SUFFIX } from '../constants'
import type { CountTemplate, LabeledOption, SheetFilters, TenureChip } from '../types'

export const tenureOf = (years: number): Tenure =>
  years <= 0 ? '0' : years <= MAX.junior ? '1-2' : years <= MAX.mid ? '3-5' : years <= MAX.senior ? '6-9' : '10+'

export const tenureChipOn = (tenure: Tenure[], chip: TenureChip) => chip.keys.every((k) => tenure.includes(k))

export const toggleTenureChip = (tenure: Tenure[], chip: TenureChip): Tenure[] =>
  tenureChipOn(tenure, chip) ? tenure.filter((k) => !chip.keys.includes(k)) : [...tenure.filter((k) => !chip.keys.includes(k)), ...chip.keys]

const pickedTenureChips = (tenure: Tenure[]) => TENURE_CHIPS.filter((chip) => chip.keys.some((k) => tenure.includes(k)))

export const appliedCount = (f: SheetFilters) => pickedTenureChips(f.tenure).length + f.status.length + (f.explore === 'recommended' ? 0 : 1)

export const proposalSubtitle = (p: Pick<Profile, 'jobCategory' | 'tenureYears' | 'careerStatus'>) =>
  [careerLine(p), CAREER_STATUSES.find((s) => s.key === p.careerStatus)?.label].filter(Boolean).join(JOINER)

export const filterSummary = (f: SheetFilters) =>
  [...pickedTenureChips(f.tenure), ...CAREER_STATUSES.filter((s) => f.status.includes(s.key))]
    .map((x) => x.label)
    .join(JOINER)

const label = <K extends string>(list: LabeledOption<K>[], k: K) => list.find((x) => x.key === k)?.label ?? k

export const categoryLabel = (k: JobCategory) => label(JOB_CATEGORIES, k)
export const statusLabel = (k: CareerStatus) => label(CAREER_STATUSES, k)

export const careerLine = (p: Pick<Profile, 'jobCategory' | 'tenureYears'>) =>
  [p.jobCategory && categoryLabel(p.jobCategory), p.tenureYears == null ? null : p.tenureYears === 0 ? NEWCOMER : `${p.tenureYears}${TENURE_SUFFIX}`]
    .filter(Boolean)
    .join(JOINER)

export const toggleExplore = (f: SheetFilters, key: SheetFilters['explore']): SheetFilters => ({ ...f, explore: f.explore === key ? null : key })

export const exploreLabel = (key: string, label: string, sent: number | undefined) => (key === 'offers' && sent !== undefined ? `${label} ${sent}` : label)

export const countLabel = (template: CountTemplate, count: number) => `${template.head}${count}${template.tail}`

export const profileWebPath = (id: string) => profilePath(encodeURIComponent(id))
