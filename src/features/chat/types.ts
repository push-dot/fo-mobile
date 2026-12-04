import type { MascotColor } from '@/theme/types'
import type { ComponentRef, ReactNode, RefObject, Ref, ComponentProps } from 'react'
import type { View, TextInputInstance, StyleProp, ViewStyle } from 'react-native'
import type { A2uiAnswerContext, A2uiKind, A2uiMessage, A2uiResultActionId, Application, LinkKind, BotContract, ChatIntent, Offer, Posting, Profile, StreamEvent, UserMemory, Conversation, Tone, AccessMode } from '@push/api-client'
import type { Icon3DName, IconName } from '@push/design-system'
import type { AttachmentKind, BotId, LocalActivity } from '@/features/bots'
import type { MenuAction, Text } from '@/shared/components'
import type { PickedFile } from '@/features/sources'
import type { PLANS } from './constants'
import type { botApi } from '@/shared/infrastructure'

export type ToolState = 'run' | 'ok' | 'err' | 'wait'

export type ChatItem =
  | { type: 'user'; id: string; text: string; attachment?: string }
  | { type: 'agentText'; id: string; text: string; detail?: string; bullets?: string[]; sources?: BotContract.Attachment[]; undo?: string }
  | { type: 'notice'; id: string; notice: RunNotice }
  | { type: 'think'; id: string; seconds: number }
  | { type: 'tool'; id: string; name?: string; action: string; target?: string; state: ToolState; result?: string; extra?: string[]; error?: string; warning?: string }
  | { type: 'surface'; id: string; kind: A2uiKind; messages: A2uiMessage[] }
  | { type: 'file'; id: string; name: string; meta?: string; progress?: number; preview?: boolean; url?: string }
  | { type: 'worked'; id: string; seconds: number }
  | { type: 'error'; id: string; text: string; code?: string; reason?: string }

export type DiffLine = { n?: number; sign: '+' | '-' | '~' | ''; text: string }

export type Awaiting = 'approval' | 'choice'

export type ChatEvent =
  | ChatItem
  | { type: 'start'; at: number }
  | { type: 'status'; verbs: string[]; at?: number }
  | { type: 'token'; text: string }
  | { type: 'sources'; sources: BotContract.Attachment[] }
  | { type: 'wait'; surfaceId: string }
  | { type: 'answer'; surfaceId: string; picked: string[] }
  | { type: 'reopen'; surfaceId: string }
  | { type: 'queue'; text: string; file?: PickedFile }
  | { type: 'dequeue' }
  | { type: 'stop'; resumable?: boolean; turn?: string }
  | { type: 'done'; at: number; awaiting?: Awaiting }

export type ChatState = {
  items: ChatItem[]
  working: { verbs: string[]; startedAt: number } | null
  waiting: string | null
  awaiting: Awaiting | null
  queue: { text: string; file?: PickedFile }[]
  interrupted: boolean
  runStartedAt: number | null
  runAfter: string | null
}

export type Step = { wait: number; frame: StreamEvent }

export type ReviewPageRequest = {
  lines: DiffLine[]
  apply?: () => void
  undo?: () => void
  onDismiss?: () => void
}

export type Draft = { text: string; file?: PickedFile; chip?: string; chipKind?: AttachmentKind; chipId?: string }

export type Outgoing = RunInput & { file?: PickedFile; reattach?: boolean }

export type HeldMessage = { text: string; file?: PickedFile; attachment?: string; intent?: ChatIntent; context?: RunContext }

export type PendingOpen = { title: string; message: string; attachment?: string | PickedFile; intent?: ChatIntent; context?: RunContext }

export type SeqMark = { seq?: number }

export type StreamEnd = { reason: 'terminal' | 'reattach-empty' | 'no-seq' }

export type ChatTransport = {
  docs?: () => Promise<ChatDoc[]>
  account?: () => Promise<Account>
  quickStart?: (key: string) => Promise<QsData>
  upload: (file: PickedFile) => Promise<UploadedSource | null>
  events: (run: RunInput, signal: AbortSignal, end: StreamEnd, seen: SeqMark, onSend: () => void) => AsyncIterable<ChatEvent>
  cancel: (id: string) => Promise<{ resumable: boolean }>
  followsLive: boolean
  stopAborts: boolean
  attach?: (engine: ChatRunEngine) => void
}

export type BotKind = 'push' | 'company'

export type AppearKind = 'up' | 'bubble' | 'fade'

export type HeaderLight = 'none' | 'new' | 'limit' | 'error'

export type CreditBannerInfo = { lines: string[]; action: 'plan' | 'credits' | null }

export type SharedFile =
  | { documentId: string; name?: string }
  | { sourceId: string; name: string; mimeType?: string }
  | { profile: true; name: string; photo?: boolean }

export type RunPhase = 'idle' | 'working' | 'stopping'

export type HeaderMenuId = 'profile' | 'find' | 'clear' | 'delete'

export type HeaderMenuItem = { id: HeaderMenuId; label: string; destructive?: boolean; systemImage: NonNullable<MenuAction['systemImage']>; icon: IconName }

export type DraftText = { text: string }

export type RunningRow = { type: 'running'; id: 'running' }

export type ThreadRow = ChatItem | RunningRow

export type QsLayout = 'link' | 'match' | 'pick' | 'status' | 'calendar' | 'cards' | 'reply'

export type QsInput = { picked: QsItem[]; url: string; chips: string[]; option: boolean; doc?: string; documentId?: string; task: string; custom: string }

export type QsAction = string | { countLabel: (count: number) => string } | { tasks: true }

export type QuickStart = {
  key: string
  label: string
  icon: Icon3DName
  title: string
  description: string
  layout: QsLayout
  action?: QsAction
  multi?: boolean
  grid?: boolean
  docLabel?: string
  readsHub?: boolean
  listLabel?: string
  openList?: boolean
  custom?: string
  customHeight?: number
  instant?: boolean
}

export type QuickStartOpen = { title: string; message: string; intent: ChatIntent; context?: { documentId: string } }

export type Chip = Pick<QuickStart, 'key' | 'label' | 'icon'>

export type LiveLine =
  | { kind: 'run'; phase: 'queued'; since: Date; ahead: number }
  | { kind: 'run'; phase: 'thinking'; since: Date; text: string }
  | { kind: 'run'; phase: 'working'; since: Date; text: string }
  | { kind: 'waiting'; since: Date; for: 'answer' | 'confirm'; cardId: string; text: string; named?: true }

export type RunNotice =
  | { kind: 'stopped'; resumable: boolean }
  | { kind: 'failed'; text: string }
  | { kind: 'error'; code: string | undefined; reason: string | null }

export type NoticeBubble = { text: string; detail?: string }

export type StatusLineView = {
  mascot: 'idle' | 'think' | 'work' | 'help'
  still?: boolean
  tone: 'neutral' | 'help' | 'quiet'
  text: string
  tail: string | null
  accessibilityLabel: string
}

export type FindStep = 'older' | 'newer'

export type FindMark = { text: string; hit: boolean }

export type TextLine = { x: number; y: number; width: number; height: number; ascender: number }

export type Point = { x: number; y: number }

export type MarkEdges = { left: Point; right: Point }

export type MentionItem = {
  id: string
  title: string
  sub: string
  kind: 'job' | 'doc' | 'link'
  tag?: string
}

export type MentionGroup = { title: string; items: MentionItem[] }

export type ComposerLayout = { box: boolean; wrapLength: number }

export type FollowScroll = 'instant' | 'animated' | 'fresh'

export type ReviewKind = 'title' | 'headline' | 'section' | 'role' | 'text'

export type ReviewPart = { text: string; strong?: boolean }

export type ReviewRow = { kind: ReviewKind; sign: '' | '+' | '-'; parts: ReviewPart[]; date?: string }

export type ThreadCellKind = 'running' | 'streaming' | 'item'

export type ErrorView = 'hidden' | 'readOff' | 'plan' | 'notice' | 'line'

export type MaterialPickRow = { id: string; title: string; meta: string }

export type MaterialPickSection = { title: string; rows: MaterialPickRow[] }

export type PageModalVariant = { ios: boolean; sheet?: boolean; mpage?: boolean; white?: boolean; tight?: boolean }

export type PageModalFrame = {
  modalPage: boolean
  iosSheet: boolean
  top: number | undefined
  headerHeight: number | undefined
  headerSide: number
  headerBelow: number | undefined
  footerSide: number | undefined
  footerPad: number
}

export type QsDocOption = { id: string; fileName: string }

export type QsDocChoice = { id?: string; name: string }

export type BotTextBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'ordered'; items: string[] }
  | { kind: 'link'; label: string; route: string; tail: string }
  | { kind: 'heading'; level: 1 | 2; text: string }
  | { kind: 'sub'; text: string; route?: string }
  | TableBlock

export type TableBlock = { kind: 'table'; head: string[]; rows: string[][] }

export type SurfaceItem = Extract<ChatItem, { type: 'surface' }>

export type SurfaceActionEffects = {
  send: (text: string) => void
  openDocument: (documentId: string) => void
  openReview: (lines: DiffLine[]) => void
  openPlan: () => void
  openPosting: (postingId: string) => void
  share: (documentId: string, name?: string) => void
  convert: (documentId: string) => void
  change: (label: string) => void
}

export type A2uiLocal =
  | { name: 'open_review' | 'share'; documentId: string }
  | { name: 'result_action'; id: A2uiResultActionId }
  | { name: 'open_plan' }
  | { name: 'change'; optionId: string }
  | { name: 'open_posting'; postingId: string }

export type QsSources = {
  bookmarks?: Posting[]
  applications?: Application[]
  offers?: Offer[]
  follows?: Profile[]
  recent?: Posting[]
  recommended?: Profile[]
  profile?: Profile
  doc?: string
}

export type PlanKey = (typeof PLANS)[number]['key']

export type PaymentGate = 'wait' | 'buy' | 'closed'

export type BotChatThreadView = { rows: ThreadRow[]; lastId?: string; queue: ChatState['queue']; live: boolean; working: boolean }

export type BotChatScroll = { headerHeight: number; unseen: number; atBottom: boolean; onAtBottom: (atBottom: boolean) => void }

export type ReadOffAction = 'attach' | 'settings'

export type BotChatActions = { onLocal: (item: SurfaceItem, action: A2uiLocal) => void; onReadOff: (action: ReadOffAction) => void }

export type UploadedSource = { id: string; jobId?: string }

export type RunSignal = ChatEvent | { type: 'uploaded'; source: UploadedSource }

export type ComposerInput = {
  value: string
  onChangeText: (t: string) => void
  placeholder: string
  label?: string
  maxLength?: number
  disabled?: boolean
}

export type Host = ComponentRef<typeof View>

export type Paint = { enlist: (key: string, side: 'left' | 'right', edge: RefObject<Host | null>) => void; drop: (key: string) => void }

export type ConsentFlow = { open: boolean; pendingOpen: PendingOpen | null; retry: (() => void) | null }

export type ChatRunEngine = {
  send: (id: string, text: string, attachment?: string | PickedFile, intent?: ChatIntent, context?: RunContext) => void
  answerSurface: (id: string, surfaceId: string, body: A2uiAnswerContext) => void
  stop: (id: string) => Promise<string | undefined>
  chat: (id: string) => ChatState | undefined
  edit: (id: string, change: (chat: ChatState) => ChatState) => void
  epoch: () => number
  isFresh: (id: string, since: number) => boolean
  restore: (id: string, opened: OpenedChat) => void
  prepend: (id: string, older: readonly ChatItem[], nextCursor: string | null) => void
  forget: (id: string) => void
  dropRun: (id: string) => void
  clearLocal: (id: string) => void
  removeLocal: (id: string) => void
  reset: () => void
  releaseConsent: () => PendingOpen | null
  laterConsent: () => void
  onSignal: (listener: RunListener) => () => void
}

export type RunListener = (id: string, signal: RunSignal) => void

export type OpenedChat = { chat: ChatState; cursor: string | null; live: { after: number; piece?: string } | null }

export type OlderTurns = { items: ChatItem[]; nextCursor: string | null }

export type A2uiRouted = { kind: 'answer'; surfaceId: string; body: A2uiAnswerContext } | { kind: 'local'; surfaceId: string; action: A2uiLocal } | null

export type SurfaceChoice = { id?: string; label?: string; change?: boolean }

export type SurfaceChoiceProps = { questions?: { choices?: SurfaceChoice[] }[] }

export type SurfaceDocumentProps = { documentId?: string; name?: string; actions?: { id?: string; label?: string }[] }

export type SurfaceDiffProps = { lines?: { sign?: string; text?: string }[] }

export type SharedFileKind = 'sourceId' | 'profile' | 'documentId'

export type SharedBytes = { name: string; bytes: Uint8Array; mimeType?: string }

export type DeliverFile = (file: SharedBytes) => Promise<unknown>

export type MutationCallbacks = { onError?: (error: unknown) => void }

export type ChatLeading = 'back' | 'none' | 'botHome'

export type CreditAction = NonNullable<CreditBannerInfo['action']>

export type ChoiceRow = { label: string; sub: string }

export type HeaderMenuTarget = { botId?: string; name?: string; kind?: BotKind; onFind?: () => void }

export type MentionPosting = { id: string; title: string; company: string; location: string }

export type MentionLink = { id: string; kind: LinkKind; title: string; url: string }

export type RowA11y = { role: 'button' | 'checkbox' | 'radio'; state?: { checked?: boolean; selected?: boolean } }

export type FindEdges = Partial<Record<'left' | 'right', Point>>

export type BotBlockContext = { markId: string; at: number; above: (number | undefined)[]; xl: boolean; tableWidth: number }

export type BotBlockView<K extends BotTextBlock['kind']> = (block: Extract<BotTextBlock, { kind: K }>, c: BotBlockContext) => ReactNode

export type OpenChatState = { id: BotId | null; ready: boolean; failed: boolean }

export type QsRowParts = { leadPick?: boolean; trailPick?: boolean; inlineBadge?: boolean; trailBadge?: boolean; meta?: boolean; logoSub?: boolean; sendsOnPress?: boolean }

export type QsLayoutView = {
  qs: QuickStart
  all?: boolean
  url: string
  setUrl: (v: string) => void
  clip: string
  chips: string[]
  setChips: (next: (cur: string[]) => string[]) => void
  option: boolean
  setOption: (on: boolean) => void
  items: QsItem[]
  visible: QsItem[]
  empty?: string
  task: number
  setTask: (n: number) => void
  custom: string
  setCustom: (v: string) => void
  listOpen: boolean
  isOn: (id: string) => boolean
  isCardOn: (id: string) => boolean
  onCardPick: (id: string) => void
  onRowPress: (item: QsItem) => void
  onSeeAll?: () => void
}

export type QsLayoutSlot = 'top' | 'body'

export type QsLayoutRender = (v: QsLayoutView) => ReactNode

export type A2uiSurfaceProps = {
  messages: readonly A2uiMessage[]
  interactive: boolean
  onAnswer: (surfaceId: string, body: A2uiAnswerContext) => void
  onLocal: (surfaceId: string, action: A2uiLocal) => void
}

export type AccountPageProps = { account?: Account; onPlan: () => void; onUsage: () => void; onMemories: () => void }

export type AccountRowProps = { label: string; value?: string; bold?: boolean; plain?: boolean; onPress?: () => void }

export type AwaitingRowProps = { text: string; color?: MascotColor }

export type BotChatAboveProps = { id: string; awaiting: Awaiting | null; color: MascotColor; kind?: BotKind; showQuickStarts: boolean }

export type BotChatFailedProps = { onRetry: () => void }

export type BotChatHeaderProps = {
  id: string
  name?: string
  kind?: BotKind
  color: MascotColor
  light: HeaderLight
  leading: ChatLeading
  find: ChatFind
}

export type BotChatListProps = {
  id: string
  color: MascotColor
  thread: BotChatThreadView
  scroll: BotChatScroll
  highlight: { query: string; currentId?: string; currentHit?: number }
  actions: BotChatActions
}

export type BotChatOpenedProps = { address: string; onRetry: () => void }

export type BotChatThreadProps = { id: BotId; ready: boolean }

export type QueueFooterProps = { queue: ChatState['queue'] }

export type UserBubbleViewProps = { children: ReactNode; attachment?: string; minWidth?: number }

export type ComposerAreaProps = {
  botId?: string
  placeholder: string
  onSend: (text: string, attachment?: PickedFile | string) => void
  working?: boolean
  onStop?: () => void
  above?: ReactNode
  inputRef?: React.RefObject<TextInputInstance | null>
  disabled?: boolean
}

export type ComposerProps = ComposerInput & {
  onSend: () => void
  working?: boolean
  onStop?: () => void
  onAttach?: () => void
  onMention?: () => void
  attachment?: string
  onClearAttachment?: () => void
  inputRef?: Ref<TextInputInstance>
  tools?: boolean
  sending?: boolean
}

export type ComposerAttachmentProps = { name: string; onClear?: () => void }

export type ComposerFieldProps = { input: ComposerInput; inputRef?: Ref<TextInputInstance>; xl: boolean; fontScale: number; lineHeight: number; onHeight: (height: number) => void }

export type ComposerSendProps = { canSend: boolean; sending?: boolean; onPress: () => void }

export type ComposerStopProps = { onPress?: () => void }

export type ComposerToolProps = { icon: 'plus' | 'at'; label: string; onPress?: () => void }

export type ConsentSheetProps = { kind: BotKind | undefined }

export type BotBlockProps = { block: BotTextBlock; markId: string; at: number; above: (number | undefined)[]; xl: boolean }

export type BotLinkProps = { label: string; route: string; tail: string }

export type BotPlainListProps = { items: string[]; markId: string; hitsBefore: (number | undefined)[]; xl: boolean }

export type BotSourcesProps = { itemId: string; sources: BotContract.Attachment[]; xl: boolean }

export type BotSubProps = { text: string; route?: string }

export type BotTextProps = { item: Extract<ChatItem, { type: 'agentText' }> }

export type BubbleProps = { children: React.ReactNode; gap?: number; wide?: boolean }

export type BulletListProps = { items: string[]; markId: string; hitsBefore?: number[] }

export type DetailProps = { text: string }

export type ErrorChatItem = Extract<ChatItem, { type: 'error' }>

export type ErrorEntryProps = { item: ErrorChatItem; onReadOff?: (action: ReadOffAction) => void }

export type ErrorLineProps = { id: string; text: string }

export type FileCardProps = { item: Extract<ChatItem, { type: 'file' }> }

export type ItemProps = {
  chatId: string
  item: ChatItem
  onLocal?: (item: SurfaceItem, action: A2uiLocal) => void
  onReadOff?: (action: ReadOffAction) => void
}

export type ItemOf<K extends ChatItem['type']> = Omit<ItemProps, 'item'> & { item: Extract<ChatItem, { type: K }> }

export type MdTableProps = { table: TableBlock; width: number }

export type NoticeProps = { id: string; notice: RunNotice }

export type NumberMarkProps = { n: number; color?: 't1' | 't3' }

export type NumberedListProps = { items: string[]; markId?: string; hitsBefore?: number[] }

export type PlanRequiredProps = { id: string }

export type ProfileUndoProps = { changeId: string }

export type QueuedProps = { text: string }

export type ReadOffProps = { text: string; onAction: (action: ReadOffAction) => void }

export type RichProps = { text: string; markId?: string; hitsBefore?: number } & ComponentProps<typeof Text>

export type ShareButtonProps = { onPress: () => void }

export type SurfaceRowProps = { chatId: string; item: SurfaceItem; onLocal?: (item: SurfaceItem, action: A2uiLocal) => void }

export type UserBubbleProps = { item: Extract<ChatItem, { type: 'user' }> }

export type GroupTitleProps = { children: string; count?: number }

export type HeaderPillProps = {
  botId?: string
  name?: string
  kind?: BotKind
  color?: MascotColor
  light?: HeaderLight
  leading?: ChatLeading
  onFind?: () => void
}

export type HeaderNameButtonProps = { name: string; color: MascotColor; light: HeaderLight; xl: boolean; height: number; filled: boolean; onPress: () => void }

export type HeaderPillGlassProps = { xl: boolean; height: number; children: ReactNode }

export type CreditBannerProps = { banner: CreditBannerInfo; onAction: (action: CreditAction) => void }

export type FindBarProps = { query: string; label: string; onQuery: (q: string) => void; onStep: (step: FindStep) => void; onClose: () => void }

export type FindTextProps = ComponentProps<typeof Text> & { itemId: string; current?: boolean }

export type HeaderLampProps = { light: HeaderLight }

export type MarkEdgeProps = { markKey: string; side: 'left' | 'right' }

export type MarkPadProps = { pt: number }

export type MarkedProps = { text: string; itemId: string; current?: boolean }

export type NewMessagesPillProps = { count: number; onPress: () => void }

export type MarkProps = { text: string; color: string; size?: number; round?: boolean }

export type MemoryEditorProps = { memory: UserMemory; onDone: () => void }

export type MemoryRowProps = { memory: UserMemory; onPress: () => void }

export type MentionPopoverProps = { query: string; onPick: (m: MentionItem) => void }

export type MentionRowProps = { group: string; item: MentionItem; first: boolean; onPick: (m: MentionItem) => void }

export type AppearProps = {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  kind?: AppearKind
  delay?: number
  duration?: number
}

export type NoteProps = { children: string; spaced?: boolean }

export type OnboardingProps = {
  kind: BotKind
  name: string
  postingTitle?: string | null
  top?: number
}

export type PageModalProps = Omit<PageModalVariant, 'ios'> & {
  onClose?: () => void
  title: string
  right?: ReactNode
  left?: ReactNode
  nav?: boolean
  children: ReactNode
  footer?: ReactNode
  page?: boolean
  closeFilled?: boolean
  fadeAbove?: number
  scroll?: boolean
}

export type PageModalBodyProps = { scroll: boolean; flush: boolean; withFooter: boolean; children: ReactNode }

export type PageModalFadeProps = { fill: string; fadeAbove: number }

export type PageModalFooterProps = { frame: PageModalFrame; fill: string; fadeAbove: number; children: ReactNode }

export type PageModalHeaderProps = { frame: PageModalFrame; title: string; left?: ReactNode; right?: ReactNode; closeFilled?: boolean; onClose: () => void }

export type PickProps = { on: boolean; square?: boolean }

export type PlanPageProps = { inSheet?: boolean }

export type LinkRowProps = { label: string; onPress: () => void }

export type PlanCardProps = { plan: (typeof PLANS)[number]; badge: string | null; current: boolean; disabled: boolean; onPress: () => void }

export type QuickStartRowProps = { kind: BotKind; onChip: (key: string) => void }

export type QuickStartSheetProps = { qs: QuickStart | null; onClose: () => void; all?: boolean }

export type AddChipProps = { onPress: () => void }

export type CalendarEventProps = { event: QsItem }

export type CalendarTaskProps = { label: string; on: boolean; onPress: () => void }

export type DocFieldProps = {
  label: string
  doc?: string
  docId?: string
  picking: boolean
  docs: QsDocOption[]
  onToggle: () => void
  onPick: (doc: QsDocOption) => void
  onSeeAll?: () => void
}

export type DocRowProps = { fileName: string; on: boolean; onPress: () => void }

export type ItemRowProps = { item: QsItem; layout: string; on: boolean; onPress?: () => void }

export type LinkFieldProps = { value: string; onChangeText: (v: string) => void }

export type LinkInputProps = { url: string; setUrl: (v: string) => void; clip: string }

export type OptionCardProps = { item: QsItem; on: boolean; grid?: boolean; flat?: boolean; onPress: () => void }

export type PickerRowProps = { label: string; value: string; onPress: () => void }

export type QuickStartBodyProps = { qs: QuickStart; onClose: () => void; all?: boolean }

export type QuickStartCalendarProps = { items: QsItem[]; task: number; setTask: (n: number) => void }

export type QuickStartCardsProps = {
  qs: QuickStart
  items: QsItem[]
  all?: boolean
  isOn: (id: string) => boolean
  onPick: (id: string) => void
  custom: string
  setCustom: (v: string) => void
  onSeeAll?: () => void
}

export type QuickStartFrameAction = { label: string; onPress: () => void; disabled: boolean }

export type QuickStartFrameProps = { qs: QuickStart; all?: boolean; action?: QuickStartFrameAction; onClose: () => void; children: ReactNode }

export type QuickStartLayoutProps = { slot: QsLayoutSlot; view: QsLayoutView }

export type QuickStartListProps = { items: QsItem[]; empty?: string; layout: string; isOn: (id: string) => boolean; onPress: (item: QsItem) => void; onSeeAll?: () => void }

export type QuickStartMatchProps = { chips: string[]; setChips: (next: (cur: string[]) => string[]) => void; option: boolean; setOption: (on: boolean) => void }

export type ReviewChangedProps = { row: ReviewRow; pull: boolean }

export type ReviewFooterProps = { onUndo: () => void; onApply: () => void }

export type ReviewPartsProps = { row: ReviewRow; strike?: boolean }

export type ReviewPlainProps = { row: ReviewRow }

export type RunningLineProps = { chatId: string; color: MascotColor }

export type StatusLineRowProps = { view: StatusLineView; color: MascotColor }

export type StatusLineProps = { line: LiveLine; color?: MascotColor }

export type StatusRowProps = { verbs: string[]; startedAt: number; color?: MascotColor }

export type StreamingItemProps = Pick<ItemProps, 'onLocal' | 'onReadOff'> & { chatId: string; row: ChatItem }

export type ThreadCellCallbacks = Pick<ItemProps, 'onLocal' | 'onReadOff'>

export type ThreadCellProps = ThreadCellCallbacks & {
  chatId: string
  row: ThreadRow
  color: MascotColor
  live: boolean
  last: boolean
}

export type ConversationRow = Conversation & { status?: 'NEEDS_APPROVAL' | 'RUNNING' | 'DONE' | null; lastLine?: string | null; company?: string | null }

export type ChatDoc = { id: string; fileName: string; size: number; createdAt: string; aiMade?: boolean }

export type Account = {
  plan: 'FREE' | 'PRO' | 'ULTRA'
  credits: { used: number; total: number } | null
  paymentsEnabled?: boolean
  creditsRefillAt?: string
  usageByBot?: { name: string; percent: number }[]
}

export type QsItem = {
  id: string
  title: string
  over?: string
  sub?: string
  logo?: { text: string; color: string }
  avatar?: { text: string; color: string }
  badge?: { label: string; solid?: boolean }
  meta?: string
  body?: string
  date?: { dow: string; day: string; color: 'red' | 'orange' | 'green' }
  seg?: number
  selected?: boolean
}

export type QsData = {
  segments?: string[]
  empty?: (string | undefined)[]
  items: QsItem[]
  doc?: string
  chips?: string[]
}

export type RunContext = { documentId?: string; evidenceIds?: string[]; materials?: BotContract.AttachmentRef[] }

export type SendRun = { kind: 'send'; conversationId: string; text?: string; attachment?: string; interrupted?: boolean; intent?: ChatIntent; context?: RunContext }

export type FollowRun = { kind: 'follow'; conversationId: string; after?: number; piece?: string }

export type ResolveRun = { kind: 'resolve'; conversationId: string; resolve: { approvalId: string; optionId: string; optionIds?: string[] } }

export type RunInput = SendRun | FollowRun | ResolveRun


export type StatusFrame = { phase?: string; cardId?: string }

export type CancelledFrame = { resumable?: boolean }

export type DoneFrame = { sources?: BotContract.Attachment[] }

export type TypedFrame = { type: string }

export type NoticeFrame = { text?: string; seq?: number }

export type SourceDocInput = { id: string; fileName: string; size: number; createdAt: string | null; origin: string }

export type QsSegment = { label: string; items: QsItem[]; empty: string }

export type StreamFrame = { type: string; seq?: number; turn?: string; text?: string }

export type StreamState = { source: AsyncIterator<StreamFrame>; seq?: number; piece: string | null; got: boolean; ended: boolean }

export type LiveTurn = { turnId: string; lastSeq: number }

export type QuickStartSourceLoaders = { [K in keyof QsSources]-?: () => Promise<QsSources[K]> }

export type ChatBotsApi = typeof botApi.bots

export type ResolveState = { asked: boolean; failure?: { err: unknown }; follow?: AsyncIterator<ChatEvent> }

export type RunEventsOf = { [K in RunInput['kind']]: (run: Extract<RunInput, { kind: K }>, signal: AbortSignal, end: StreamEnd, seen: SeqMark, onSend: () => void) => AsyncIterable<ChatEvent> }

export type FileBytesLoaders = { [K in SharedFileKind]: (f: Extract<SharedFile, Record<K, unknown>>) => Promise<SharedBytes> }

export type DeliverCallbacks = MutationCallbacks & { deliver: DeliverFile }

export type ArtifactFile = { url: string; name: string }

export type DraftStoreState = { byBot: Record<string, Draft> }

export type BotSendsState = { count: number }

export type OlderCursorsState = { byBot: Readonly<Record<string, string | null>> }

export type ReadingStoreState = { byBot: Readonly<Record<BotId, LocalActivity>> }

export type ReviewPageState = { request: ReviewPageRequest | null }

export type AccessModeOption = { key: AccessMode; label: string }

export type LogoShape = { radius: number; font: number }

export type RowMotionValue = { key: string; live: boolean }

export type FindHighlightValue = { query: string; currentId?: string; currentHit?: number }

export type FindHit = { id: string; hit: number }

export type FindCurrent = { id?: string; hit?: number }

export type ChatFind = {
  open: boolean
  show: () => void
  close: () => void
  query: string
  setQuery: (text: string) => void
  label: string
  step: (to: FindStep) => void
  currentId?: string
  highlight: FindHighlightValue
}

export type ChatFailureExtra = { code?: string; reason?: string }

export type RunAttempt = { run?: RunInput; release?: boolean }

export type InstantParams = { instant?: string }

export type ThreadRowsInput = { id: string; items: readonly ChatItem[]; empty: boolean; working: boolean; kind?: BotKind; name?: string; postingTitle?: string | null }

export type MaterialSectionLabels = { doc: string; bookmark: string }

export type ToolChatItem = Extract<ChatItem, { type: 'tool' }>

export type RunContextCarrier = { context?: RunContext }

export type FileCarrier = { file?: PickedFile }

export type TextSpan = { start: number; end: number }

export type A2uiActionEnvelope = { action?: { name?: unknown; surfaceId?: unknown; context?: unknown } }

export type FindThread = { items: () => readonly ChatItem[]; hasOlder: () => boolean; loadOlder: () => Promise<unknown> }

export type QuickStartStart = (i: QsInput) => QuickStartOpen | null | undefined

export type ToneOption = { key: Tone; label: string }

export type RoleProfile = { headline: string; careers: { role: string; endedOn?: string | null }[] }

export type HeaderLightInput = { creditsOut: boolean; unseenBotMessages: number; failed?: boolean; attention?: boolean }

export type CreditBannerInput = { plan: 'FREE' | 'PRO' | 'ULTRA' | undefined; refillAt: Date | null; paymentsEnabled: boolean }

export type AppearValue = { setValue: (v: number) => void }

export type AppearOptions = { still: boolean; reduce: boolean }

export type AppearAnimation = { stop: () => void }

export type MentionSources = { postings: readonly MentionPosting[]; docs: readonly ChatDoc[]; links: readonly MentionLink[] }

export type WorkingVerbs = { verbs: readonly string[] }

export type GreetingInput = { greet: boolean; name?: string; postingTitle?: string | null }

export type BotBlockViews = { [K in BotTextBlock['kind']]: BotBlockView<K> }

export type ItemViews = { [K in ChatItem['type']]: (p: ItemOf<K>) => ReactNode }

export type ThreadRowRenderInfo = { item: ThreadRow }
