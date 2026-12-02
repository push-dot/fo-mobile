import type { Posting } from '@push/api-client'
import type { Icon3DName } from '@push/design-system'
import type { Href } from 'expo-router'
import type { SectionKind } from '@/features/jobs'

export type HomePostingCard = Pick<
  Posting,
  'id' | 'company' | 'title' | 'imageUrl' | 'location' | 'careerMin' | 'careerMax' | 'bookmarked'
>

export type HomeSnapshotSections = Record<SectionKind, HomePostingCard[]>

export type HomeSnapshot = {
  version: number
  savedAt: number
  sections: HomeSnapshotSections
  unreadCount: number
}

export type SplashHideInputs = {
  hasSession: boolean
  snapshotReady: boolean
  timedOut: boolean
}

export type SectionCardProps = {
  posting: Posting
  onBookmark: (posting: Posting) => void
}

export type SectionProps = { kind: SectionKind; title: string; skeleton: boolean; onBookmark: (posting: Posting) => void }

export type HomeShortcut = { label: string; icon: Icon3DName; glow: string; opacity: number; href: Href }

export type HomeHydrationState = { userId: string | null }
