import type { DetailFrom } from '@/features/web-detail'
import type { SectionKind } from '@/features/jobs'

export type PostingDetailScreenProps = { id: string; from?: DetailFrom }

export type SectionScreenProps = { kind: SectionKind }
