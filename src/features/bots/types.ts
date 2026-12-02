import type { BotContract, Posting } from '@push/api-client'
import type { ReactNode } from 'react'
import type { MenuAction } from '@/shared/components'

export type BotId = string & { readonly __brand: 'BotId' }

export type BotAddress = BotId | 'push'

export type CardId = string & { readonly __brand: 'CardId' }

export type BotColor = BotContract.BotColor
export type BotKind = 'push' | 'company'

export type AttachmentKind = 'file' | 'document' | 'posting' | 'link'
export type Attachment = { kind: AttachmentKind; id: string; title: string }

export type BotActivity =
  | { phase: 'idle' }
  | { phase: 'queued'; since: Date; ahead: number }
  | { phase: 'thinking'; since: Date; label: string | null }
  | { phase: 'working'; since: Date; label: string }
  | { phase: 'waiting'; since: Date; for: 'answer' | 'confirm'; cardId: CardId; cardTitle: string }

export type BotOutcome = { kind: 'failed'; at: Date }

type BotCommon = {
  id: BotId
  name: string
  muted: boolean
  revision: number
  lastActivityAt: Date
  lastMessage: { preview: string; fromBot: boolean } | null
  unread: boolean
  activity: BotActivity
  outcome: BotOutcome | null
}

export type PushBot = BotCommon & { kind: 'push' }
export type CompanyBot = BotCommon & {
  kind: 'company'
  color: BotColor
  postingId: string | null
}
export type Bot = PushBot | CompanyBot

export type BotRef = { id: BotId; kind: BotKind; name: string; color: BotColor | null }

export type AllowedSite = { id: string; host: string; allowedAt: Date; kind: 'posting' | 'company' | 'other' }

export type BotProfile = {
  bot: Bot
  posting: { id: string; title: string; deadline: Date | null; closed: boolean } | null
  fitScore: number | null
  materialCount: number | null
  allowedSites: AllowedSite[] | null
}

export type NewBot = { postingId: string; color: BotColor; name?: string }

export type CreateBotResult = { bot: CompanyBot; existing: boolean }

export type BotLimit = {
  plan: 'FREE' | 'PRO' | 'ULTRA'
  max: number | null
  used: number
  table: { FREE: number; PRO: number; ULTRA: number | null }
}

export type LinkCheck =
  | {
      status: 'found'
      postingId: string
      company: string
      title: string
      deadline: Date | null
      careerMin: number | null
      careerMax: number | null
      location: string | null
      host: string
    }
  | { status: 'not_a_posting' }

export type MessageHit = { bot: BotRef; messageId: string; at: Date; fromBot: boolean; snippet: string }
export type BotSearch = { bots: { bot: Bot; line: string }[]; botTotal: number; messages: MessageHit[]; messageTotal: number }

export type MascotState = 'help' | 'done' | 'work' | 'think' | 'idle'

export type LocalActivity = { streaming?: BotActivity; reading: boolean }

export type BotRow = {
  id: BotId
  name: string
  color: BotColor | 'push'
  mascot: MascotState
  unreadDot: boolean
  line: string
  time: string
  accessibilityLabel: string
}

export type ScheduleCadence = BotContract.BotScheduleCadence

export type BotSchedule = { id: string; prompt: string; cadence: ScheduleCadence; hour: number; weekday: number | null; enabled: boolean; lastError: string | null }

export type NewSchedule = { prompt: string; cadence: ScheduleCadence; hour: number; weekday?: number }

export type PostingPick = { postingId: string; company: string; title: string }

export type PostingRow = PostingPick & { meta: string }

export type CreatePhase =
  | { kind: 'idle' }
  | { kind: 'searching'; query: string }
  | { kind: 'linkChecking'; url: string }
  | { kind: 'linkFinding'; url: string }
  | { kind: 'linkRetry'; url: string }
  | { kind: 'linkOk'; url: string; posting: PostingPick; host: string; meta: string }
  | { kind: 'linkBad'; url: string }
  | { kind: 'picked'; posting: PostingPick }
  | { kind: 'creating'; posting: PostingPick }
  | { kind: 'error'; posting: PostingPick }
  | { kind: 'limit' }

export type CreateForm = { phase: CreatePhase; color: BotColor }

export type CreateAction = { action: 'none' } | { action: 'create'; posting: PostingPick; color: BotColor }

export type PostingChoice = { type: 'open'; botId: string } | { type: 'pick'; posting: PostingPick }

export type PlanName = BotLimit['plan']

export type LimitCopy = {
  title: string
  body: string
  rows: { plan: PlanName; value: string; current: boolean }[]
}

export type HomeMenuKey = 'profile' | 'find' | 'read' | 'mute' | 'delete'

export type HomeMotion = { mode: 'still' } | { mode: 'frame3' } | { mode: 'animate'; delayMs: number }

export type HomeChrome = {
  noScale: false | undefined
  header: number
  searchTop: number
  avatar: number
  hero: number
  rowMascot: number
  nameSize: number
  nameLine: number
  nameLines: number
  timeSize: number
  timeLine: number
  msgSize: number
  msgLine: number
  msgLines: number
  heroNameSize: number
  heroNameLine: number
  control: number
  barGap: number
  rowAlign: 'center' | 'flex-start'
  mascotTop: number
  rowGap: number
  nameGap: number
  rowPadH: number
  rowPadV: number
  sectSize: number
  sectLine: number
}

export type ProfileRow =
  | { id: 'posting' | 'fit' | 'materials' | 'allowed' | 'companies' | 'schedules'; label: string; value: string }
  | { id: 'color' | 'notify' | 'delete'; label: string }

export type SchedulesView = 'loading' | 'error' | 'empty' | 'list'

export type BotErrorKind = 'limit' | 'protected' | 'conflict' | 'other'

export type BotMutationOptions = { onError?: (error: unknown) => void }

export type BotNewProps = {
  postingId?: string
  onClose: () => void
  onOpenBot: (id: BotId) => void
  onUpgrade: () => void
  onConsentRequired: (retry: () => void) => void
}

export type HomeSearchItem =
  | { kind: 'title'; key: string; text: string; gap: boolean }
  | { kind: 'bot'; key: string; bot: Bot; line: string | undefined }
  | { kind: 'message'; key: string; message: MessageHit }

export type LocalActivityMap = Readonly<Record<string, LocalActivity | undefined>>

export type HomeAccount = { name: string; plan: string | undefined }

export type PostingFacts = {
  deadline: Date | null
  careerMin: number | null
  careerMax: number | null
  location?: string | null
}

export type MascotFacts = { activity: BotActivity; unread: boolean; outcome: BotOutcome | null }

export type ProfileRowTarget = { id: BotId; postingId: string | null; company: boolean }

export type BotList = { bots: Bot[]; limit: BotLimit | undefined }

export type BotCacheSnapshot = { list: BotList | undefined; details: [readonly unknown[], BotProfile | undefined][] }

export type BotPatch = { bot: Bot; patch: { notificationsMuted?: boolean; color?: BotColor } }

export type BotHomeBarProps = {
  chrome: HomeChrome
  lift: number
  searching: boolean
  query: string
  onSearch: () => void
  onMaterials: () => void
  onChange: (value: string) => void
  onClose: () => void
}

export type BotHomeErrorProps = { onRetry: () => void }

export type BotHomeHeaderProps = {
  chrome: HomeChrome
  topInset: number
  label: string
  avatar: ReactNode
  onAccount: () => void
  onNew: () => void
  scrolled: boolean
  hideNew?: boolean
}

export type BotHomeHeroProps = { chrome: HomeChrome; motion: HomeMotion; row: BotRow; actions: MenuAction[]; onPress: () => void }

export type BotHomeListRowProps = {
  bot: Bot
  activity: LocalActivity | undefined
  now: Date
  chrome: HomeChrome
  index: number
  onMenu: (key: HomeMenuKey, bot: Bot) => void
  onOpen: (bot: Bot) => void
}

export type BotHomeLoadingProps = { chrome: HomeChrome; top: number }

export type BotHomeMessageRowProps = { message: MessageHit; when: string; label: string; done: boolean; chrome: HomeChrome; query: string; onOpen: (botId: BotId, messageId: string) => void }

export type BotHomePreviewProps = { row: BotRow }

export type BotHomeRowProps = { row: BotRow; chrome: HomeChrome; index: number; held: boolean; query?: string; actions: MenuAction[]; onPress: () => void }

export type BotHomeSearchProps = {
  query: string
  hint: boolean
  data: BotSearch | undefined
  pending: boolean
  local: LocalActivityMap
  now: Date
  chrome: HomeChrome
  top: number
  bottom: number
  bots: readonly Bot[]
  onOpenBot: (bot: Bot) => void
  onOpenMessage: (botId: BotId, messageId: string) => void
}

export type BotHomeSectionTitleProps = { text: string; gap: boolean; chrome: HomeChrome }

export type BotHomeViewProps = { live: boolean; local: LocalActivityMap; account: HomeAccount; renderAvatar: (size: number) => ReactNode; onForget: (id: string) => void }

export type BotLimitDeleteProps = { bots: readonly CompanyBot[]; onDelete: (bot: CompanyBot) => void }

export type BotLimitRowProps = { bot: CompanyBot; now: Date; onDelete: (bot: CompanyBot) => void }

export type BotNewCtaProps = { label: string; onPress: () => void; busy?: boolean; enabled: boolean; xl: boolean }

export type BotNewHeaderProps = { organizing: boolean; closeDisabled: boolean; xl: boolean; onBack: () => void; onClose: () => void }

export type BotPreviewProps = { color: BotColor; posting: PostingPick | null; creating: boolean; xl: boolean }

export type ColorSwatchProps = { name: BotColor; index: number; on: boolean; onPick: (next: BotColor) => void }

export type ColorSwatchesProps = { color: BotColor; onPick: (next: BotColor) => void }

export type FieldShellProps = { xl: boolean; grow?: boolean; children: ReactNode }

export type LimitBodyProps = { limit: BotLimit | undefined }

export type LimitViewProps = { limit: BotLimit | undefined; onUpgrade: () => void; onOrganize: () => void }

export type LinkResultProps = { posting: PostingPick; meta: string; host: string; onPress: (posting: PostingPick) => void }

export type PostingFieldProps = { posting: PostingPick | null; creating: boolean; xl: boolean; onFocus: () => void; onClear: () => void }

export type PostingResultProps = { row: PostingRow; query: string; onPress: (row: PostingRow) => void }

export type PostingSearchProps = {
  phase: CreatePhase
  rows: PostingRow[]
  loading: boolean
  xl: boolean
  onType: (text: string) => void
  onChoose: (posting: PostingPick) => void
  onClose: () => void
}

export type SearchInputBarProps = { value: string; waiting: boolean; xl: boolean; onChange: (text: string) => void; onClose: () => void }

export type BotAllowedSheetProps = { address: BotAddress; onClose: () => void }

export type BotColorSheetProps = { bot: CompanyBot; onClose: () => void }

export type BotProfileFailedProps = { bot: Bot | undefined; onRetry: () => void }

export type BotProfileHeadProps = { name: string; color: BotColor | 'push'; sub?: string }

export type BotProfileRowProps = { row: ProfileRow; bot: Bot; hasPosting: boolean; xl: boolean; onOpen: (row: ProfileRow) => void; onMute: (muted: boolean) => void }

export type BotProfileViewProps = { address: BotAddress }

export type BotSchedulesSheetProps = { botId: BotId }

export type ColorRowProps = { colors: readonly BotColor[]; start: number; picked: BotColor; onPick: (color: BotColor) => void }

export type ScheduleFormProps = { botId: BotId; onDone: () => void }

export type ScheduleRowProps = { schedule: BotSchedule; onToggle: (on: boolean) => void; onDelete: () => void }

export type PostingSummary = Pick<Posting, 'id' | 'company' | 'title' | 'deadline' | 'careerMin' | 'careerMax'>

export type BotUpdateBody = { expectedRevision: number; notificationsMuted?: boolean; color?: BotColor }

export type BotsOptions = { live?: boolean }

export type RevokeSiteVars = { bot: Bot; host: string }

export type ScheduleVars = { scheduleId: string }

export type ScheduleToggleVars = ScheduleVars & { enabled: boolean }

export type RowViewability = { id: string; viewable: boolean }

export type LabeledOption<K extends string = string> = { key: K; label: string }

export type CreateBotFlowInput = {
  setForm: (form: CreateForm) => void
  onOpenBot: (id: BotId) => void
  onConsentRequired: (retry: () => void) => void
}

export type BotHomeInput = { live: boolean; onForget: (id: string) => void }

export type BotErrorCopy = { title: string; body: string }

export type LinkFoundPosting = PostingRow & { host: string }

export type ExistingBotRef = { id: string }

export type PostingMetaOptions = { location?: boolean }

export type SearchSectionLabels = { bots?: string; messages?: string }

export type ProfileGroupsInput = {
  kind: BotKind
  posting: { deadline: Date | null } | null
  fitScore: number | null
  materialCount: number | null
  companyCount?: number | null
  allowedCount?: number | null
  scheduleCount?: number | null
}

export type SchedulesQueryState = { isLoading: boolean; isError: boolean; count: number | null }

export type ScheduleDraft = { prompt: string; cadence: ScheduleCadence; hour: number; weekday: number }
