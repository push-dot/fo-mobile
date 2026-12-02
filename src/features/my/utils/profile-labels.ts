import { CAREER_STATUSES, JOB_CATEGORIES } from '../constants'
import type { JobTenure } from '../types'
import { tenureLabel } from './tenure-label'

export const jobCategoryLabel = (key: string | null | undefined) => JOB_CATEGORIES.find((j) => j.key === key)?.label ?? ''

export const careerStatusLabel = (key: string | null | undefined) => CAREER_STATUSES.find((s) => s.key === key)?.label ?? ''

export const jobTenureLine = (p: JobTenure) =>
  [jobCategoryLabel(p.jobCategory), tenureLabel(p.tenureYears)].filter(Boolean).join(' · ')
