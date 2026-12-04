import * as api from '@push/api-client'
import { EN_CAREER_STATUS_LABELS, EN_CAREER_STATUS_SHORT_LABELS, EN_CAREER_YEAR_LABELS, EN_CATALOG_LABELS, EN_EMPLOYMENT_LABELS, EN_POST_CATEGORY_LABELS } from './constants'
import { localized } from './locale'

const relabeled = <T extends { key: string | null; label: string }>(items: T[], labels: Record<string, string>) =>
  localized({ ko: items, en: items.map((item) => ({ ...item, label: labels[String(item.key)] ?? item.label })) })

export const JOB_CATEGORIES = relabeled(api.JOB_CATEGORIES, EN_CATALOG_LABELS)
export const HUB_CATEGORIES = relabeled(api.HUB_CATEGORIES, EN_CATALOG_LABELS)
export const CAREER_YEARS = relabeled(api.CAREER_YEARS, EN_CAREER_YEAR_LABELS)
export const EMPLOYMENT_TYPES = relabeled(api.EMPLOYMENT_TYPES, EN_EMPLOYMENT_LABELS)
export const CAREER_STATUSES = relabeled(api.CAREER_STATUSES, EN_CAREER_STATUS_LABELS)
export const CAREER_STATUSES_SHORT = relabeled(api.CAREER_STATUSES, EN_CAREER_STATUS_SHORT_LABELS)
export const POST_CATEGORIES = relabeled(api.POST_CATEGORIES, EN_POST_CATEGORY_LABELS)
