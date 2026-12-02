import type { InfiniteData } from '@tanstack/react-query'
import type { AttachmentKind, BotId, BotRef, Bot } from '@/features/bots'
import type { ReactElement } from 'react'

export type MaterialTab = 'all' | 'doc' | 'bookmark' | 'link'
export type MaterialSection = Exclude<MaterialTab, 'all'>
export type MaterialKind = AttachmentKind

export type MaterialsFilter = { tab: MaterialTab; q: string; bot?: BotId }

export type MadeBy = { by: 'user' } | { by: 'bot'; bot: BotRef | null }

export type LinkLabel = 'job' | 'github' | 'portfolio' | 'blog' | 'linkedin' | 'other'

type MaterialCommon = { id: string; title: string }

export type Material =
  | (MaterialCommon & { kind: 'file'; mimeType: string; bytes: number; pages: number | null; madeBy: MadeBy; updatedAt: Date })
  | (MaterialCommon & { kind: 'document'; docKind: string; madeBy: MadeBy; updatedAt: Date })
  | (MaterialCommon & {
      kind: 'posting'
      company: string
      deadline: Date | null
      closed: boolean
      careerMin: number | null
      careerMax: number | null
      employmentType: string | null
      location: string | null
      bookmarkedAt: Date
    })
  | (MaterialCommon & {
      kind: 'link'
      url: string
      linkKind: LinkLabel
      addedAt: Date
      lastCheck: { at: Date; ok: boolean } | null
    })

export type MaterialDetail = { material: Material; usedBy: BotRef[] }

export type MaterialsPage = {
  counts: Record<MaterialSection, number>
  sections: { section: MaterialSection; items: Material[]; hasMore: boolean }[]
}

export type MaterialRowView = { title: string; sub: string }

export type SendContext = { from: 'home' } | { from: 'bot'; botId: BotId }

export type AddAction = 'link' | 'upload' | 'browse'

export type ListPage = { page: MaterialsPage; next: string | null }

export type Pages = InfiniteData<ListPage, string | undefined>

export type Target = { kind: MaterialKind; id: string }

export type ListRow =
  | { type: 'section'; key: string; section: MaterialSection; count: number }
  | { type: 'material'; key: string; material: Material }

export type ListView =
  | { state: 'loading' }
  | { state: 'error' }
  | { state: 'empty'; empty: MaterialTab | 'search' }
  | { state: 'list'; rows: ListRow[] }

export type Fact = { label: string; value: string }

export type ListSize = 'normal' | 'large'

export type NavState = { index: number; routes: { name: string }[] }

export type MaterialTarget = { kind: 'url'; url: string } | { kind: 'route'; path: string }

export type BotPickRowProps = { bot: Bot; onPress: () => void }

export type BotPickSheetProps = { title: string; subtitle?: string; onPick: ((bot: Bot) => void) | null }

export type GroupTitleProps = { label: string; count?: number }

export type MaterialDetailPageProps = { kind: MaterialKind; id: string; forBot?: string }

export type MaterialFactsProps = { facts: Fact[] }

export type MaterialItemProps = {
  material: Material
  now: Date
  onOpen: (m: Material) => void
  onSend: (m: Material) => void
  onDelete: (m: Material) => void
}

export type MaterialNavRowProps = { label: string; onPress: () => void }

export type MaterialPickRowProps = { title: string; sub: string; picked: boolean; onToggle: () => void }

export type MaterialsBodyProps = {
  view: ListView
  q: string
  bottom: number
  renderItem: ({ item }: ListRowItem) => ReactElement
  onRetry: () => void
  onAdd: (action: AddAction) => void
  onEndReached: () => void
}

export type MaterialsModalProps = { forBot?: string }

export type MaterialsNoteProps = { title: string; body: string; action?: { label: string; onPress: () => void }; alert?: boolean }

export type MaterialsSearchProps = { value: string; onChange: (q: string) => void }

export type MaterialsTabsProps = { value: MaterialTab; onChange: (tab: MaterialTab) => void }

export type SectionTitleProps = { section: MaterialSection; count: number }

export type SendBotPageProps = { kind: MaterialKind; id: string }

export type ListRowItem = { item: ListRow }

export type MaterialOf<K extends MaterialKind> = Extract<Material, { kind: K }>

export type MaterialSubFns = { [K in MaterialKind]: (m: MaterialOf<K>, now: Date) => string }

export type MaterialFactFns = { [K in MaterialKind]: (m: MaterialOf<K>, usedBy: BotRef[], now: Date) => Fact[] }

export type MaterialRouteFns = { [K in MaterialKind]: (m: MaterialOf<K>) => MaterialTarget }

export type TabOption = { key: MaterialTab; label: string }

export type EmptyCopy = { title: string; body: string; action: AddAction }

export type ListSizeSpec = { titleLines: number; subLines: number | undefined; field: { height: number; borderRadius: number } }

export type MaterialsQueryState = { data: MaterialsPage | undefined; isError: boolean }
