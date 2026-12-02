import type { CareerStatus, JobCategory, Profile, ProfileFilters, Session, Tenure } from '@push/api-client'
import type { LayoutChangeEvent } from 'react-native'

export type Explore = NonNullable<ProfileFilters['explore']>

export type SheetFilters = { tenure: Tenure[]; status: CareerStatus[]; explore: Explore | null }

export type TenureChip = { label: string; keys: Tenure[] }

export type ViewerUser = Pick<Session['user'], 'accountType' | 'companyId'> | undefined

export type OfferState = 'sent' | 'hidden' | 'open'

export type HubFilterState = {
  category: JobCategory[]
  sheet: SheetFilters
  setCategory: (category: JobCategory[]) => void
  setSheet: (sheet: SheetFilters) => void
  reset: () => void
}

export type ProfileBarState = {
  profile: Profile | undefined
  self: boolean
  following: boolean
  offer: OfferState
  toggleFollow: () => void
  share: () => void
  propose: () => void
}

export type FilterButtonProps = { onPress: () => void }

export type HubFilterSheetProps = {
  draft: SheetFilters
  sent: number | undefined
  onChange: (sheet: SheetFilters) => void
  scroll: { maxHeight: number; onLayout: (e: LayoutChangeEvent) => void }
}

export type ProfileActionProps = { icon: 'share' | 'paper'; label: string; onPress: () => void; disabled?: boolean }

export type ProfileDetailActionsProps = { ready: boolean; self: boolean; following: boolean | undefined; offer: OfferState; onFollow: () => void; onShare: () => void; onPropose: () => void }

export type ProfileRowProps = { p: Profile }

export type ProposalSheetProps = {
  name: string
  subtitle: string
  message: string
  maxHeight: number
  onScrollLayout: (e: LayoutChangeEvent) => void
  error: string | null
  onMessage: (message: string) => void
  onError: (message: string | null) => void
}

export type LabeledOption<K extends string = string> = { key: K; label: string }

export type ProfileViewer = { id: string | null; user: ViewerUser; verified: boolean }

export type CountTemplate = { head: string; tail: string }
