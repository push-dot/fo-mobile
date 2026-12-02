import type { CareerYears, EmploymentType, JobCategory, PostingFilters, Posting } from '@push/api-client'
import type { ReactNode, ReactElement } from 'react'
import type { LayoutChangeEvent, NativeSyntheticEvent, NativeScrollEvent } from 'react-native'

export type SectionKind = 'latest' | 'deadline' | 'popular'

export type PostingSort = NonNullable<PostingFilters['sort']>

export type ApplyDoc = { id: string; name: string; note: string; ai: boolean; kind: string | null; date: string | null }

export type ApplyBody = { documentIds: string[]; sourceIds: string[] }

export type Filters = {
  category: JobCategory[]
  skills: string[]
  careerYears: CareerYears[]
  location: string[]
  employmentType: EmploymentType[]
}

export type FilterKey = keyof Filters

export type RegionRow = { value: string; label: string; count: number }

export type LocationCount = { location: string; count: number }

export type SkillGroups = { found: string[]; mine: string[]; popular: string[] }

export type PhoneConflict = { canMoveDocuments: boolean }

export type MovedCounts = { documents: number; files: number }

export type JobListState = {
  filters: Filters
  sort: PostingSort
  setFilters: (filters: Filters) => void
  setSort: (sort: PostingSort) => void
  reset: () => void
}

export type ApplySheetProps = {
  main: ApplyDoc[]
  extras: ApplyDoc[]
  pickedId?: string
  extraIds: string[]
  onPick: (id: string) => void
  onToggleExtra: (id: string) => void
}

export type ContactCodeFieldsProps = {
  field: ReactNode
  canSend: boolean
  sent: boolean
  code: string
  onCode: (code: string) => void
  busy: boolean
  error: string | null
  onSend: () => void
  onConfirm: () => void
}

export type ContactDoneProps = { value: string }

export type ContactLoginEmailProps = { email: string; busy: boolean; error: string | null; onChange: () => void }

export type ContactSectionProps = { label: string; children: ReactNode }

export type DocRowProps = { doc: ApplyDoc; on: boolean; multi?: boolean; onPress: () => void }

export type FilterOptionsProps<K extends string> = {
  options: LabeledOption<K>[]
  selected: K[]
  onToggle: (k: K) => void
}

export type FilterRegionsProps = { draft: Filters; onToggle: (v: string) => void; maxHeight?: number; onLayout?: (e: LayoutChangeEvent) => void }

export type FilterRowProps = { label: string; count: string; on: boolean; check?: boolean; onPress: () => void }

export type FilterSheetBodyProps = {
  kind: FilterKey
  draft: Filters
  trending: string[]
  onChange: (filters: Filters) => void
  compact?: boolean
  scroll?: { maxHeight: number; onLayout: (e: LayoutChangeEvent) => void }
}

export type FilterSkillsProps = { selected: string[]; trending: string[]; onToggle: (s: string) => void }

export type GridCardProps = {
  posting: Posting
  width: number
  onBookmark: (p: Posting) => void
}

export type JobCardProps = {
  posting: Posting
  width?: number
  onPress?: () => void
  onPressIn?: () => void
  onBookmark?: () => void
}

export type MailCodeFieldsProps = {
  label: string
  placeholder: string
  email: string
  onEmail: (email: string) => void
  sentTo: string | null
  code: string
  onCode: (code: string) => void
  sendLabel: string
  busy: boolean
  error: string | null
  onSend: () => void
  onConfirm: () => void
}

export type PostingCardSkeletonProps = { width: number }

export type PostingGridEmptyProps = { pending: boolean; failed: boolean; cardWidth: number; onReset?: () => void }

export type PostingGridSkeletonProps = { cardWidth: number }

export type PostingGridProps = {
  filters: PostingFilters
  header?: ReactElement
  onReset?: () => void
  topInset?: number
  onScroll?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
}

export type VerifyContactPhoneBody = { phone: string; code: string; moveDocuments?: boolean }

export type VerifyContactEmailBody = { email: string; code: string }

export type LabeledOption<K extends string = string> = { key: K; label: string }

export type SectionCopy = { title: string; description: string }

export type CountTemplate = { head: string; tail: string }
