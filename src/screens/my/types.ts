import type { ProfileSection, OfferBox } from '@/features/my'

export type ApplicationDetailScreenProps = { id: string }

export type DocRenameScreenProps = { id: string; source?: boolean }

export type DocViewerScreenProps = { id: string }

export type EditProfileScreenProps = { section: ProfileSection; pushed?: boolean }

export type OfferDetailScreenProps = { id: string; box?: OfferBox }

export type OfferMessagesScreenProps = { id: string; box: OfferBox }

export type PushDocScreenProps = { id: string; jobId?: string }
