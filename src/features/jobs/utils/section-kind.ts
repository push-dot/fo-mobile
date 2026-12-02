import { SECTION_KINDS } from '../constants'
import type { SectionKind } from '../types'

export const isSectionKind = (kind: string | undefined): kind is SectionKind => SECTION_KINDS.some((k) => k === kind)
