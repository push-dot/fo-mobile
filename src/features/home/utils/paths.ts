import type { SectionKind } from '@/features/jobs'
import { SECTION_PATH_PREFIX } from '../constants'

export const homeSectionPath = (kind: SectionKind) => `${SECTION_PATH_PREFIX}${kind}` as const

export const seeAllA11y = (title: string, seeAll: string) => `${title} ${seeAll}`
