import type { ListEnvelope, Posting } from '@push/api-client'
import type { SectionKind } from '@/features/jobs'
import { HOME_SECTION_KINDS, HOME_SNAPSHOT_MAX_AGE_MS, HOME_SNAPSHOT_POSTING_DEFAULTS, HOME_SNAPSHOT_VERSION } from '../constants'
import type { HomePostingCard, HomeSnapshot, HomeSnapshotSections } from '../types'

const postingPad = (card: HomePostingCard): Posting => ({ ...card, ...HOME_SNAPSHOT_POSTING_DEFAULTS, skills: [] })

export const toPostingCard = (p: Posting): HomePostingCard => ({
  id: p.id,
  company: p.company,
  title: p.title,
  imageUrl: p.imageUrl,
  location: p.location,
  careerMin: p.careerMin,
  careerMax: p.careerMax,
  bookmarked: p.bookmarked,
})

const toSectionEnvelope = (cards: HomePostingCard[]): ListEnvelope<Posting> => ({
  data: cards.map(postingPad),
  page: { nextCursor: null, hasMore: false },
})

export const expandHomeSnapshot = (snapshot: HomeSnapshot) => ({
  sections: Object.fromEntries(HOME_SECTION_KINDS.map((k) => [k, toSectionEnvelope(snapshot.sections[k])])) as Record<
    SectionKind,
    ListEnvelope<Posting>
  >,
})

export const shrinkHomeSnapshotPayload = (
  sections: Record<SectionKind, ListEnvelope<Posting>>,
  unreadCount: number,
  savedAt: number,
): Omit<HomeSnapshot, 'version'> => {
  const trimmed = {} as HomeSnapshotSections
  for (const kind of HOME_SECTION_KINDS) {
    trimmed[kind] = sections[kind].data.map(toPostingCard)
  }
  return {
    sections: trimmed,
    unreadCount,
    savedAt,
  }
}

const isFresh = (savedAt: number, now: number) => now - savedAt <= HOME_SNAPSHOT_MAX_AGE_MS

export const parseHomeSnapshot = (raw: string | null, now: number): HomeSnapshot | null => {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as HomeSnapshot
    if (parsed.version !== HOME_SNAPSHOT_VERSION) return null
    if (!isFresh(parsed.savedAt, now)) return null
    if (!parsed.sections?.latest || !parsed.sections?.deadline || !parsed.sections?.popular) return null
    if (typeof parsed.unreadCount !== 'number') return null
    return parsed
  } catch {
    return null
  }
}
