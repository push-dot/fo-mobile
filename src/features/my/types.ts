import type { OfferMenuDeps as SharedOfferMenuDeps } from '@push/shared'
import type { MenuAction } from '@/shared/components'
import type { MySource, PickedFile } from '@/features/sources'
import type { ConfirmRequest } from '@/shared/dialogs/types'
import type { ToastInput } from '@/shared/stores/types'
import type { SETTINGS_PICK_KEY, SETTINGS_PICKS, FIT_RINGS } from './constants'
import type { ComponentType, ReactNode } from 'react'
import type { NativeScrollEvent, NativeSyntheticEvent, Animated, GestureResponderHandlers, StyleProp, ViewStyle } from 'react-native'
import type { Application, ApplicationStage, Offer, Profile, UserRef, Post, BlockedUser, Career, CompanyVerification, OfferPosting, Settings, LinkKind, MyPostsSort } from '@push/api-client'

export type CalendarEventType = 'INTERVIEW' | 'DEADLINE' | 'FOLLOW_UP' | 'COFFEE_CHAT' | 'CUSTOM'

export type CalendarEvent = {
  id: string
  type: CalendarEventType
  title: string
  startsAt: string
  endsAt: string | null
  notes: string
  location?: string | null
  applicationId?: string | null
}

export type FitPartKey = 'techStack' | 'experienceLink' | 'careerLevel' | 'keyword' | 'domain'

export type ApplicationDetail = Application & {
  stageEnteredAt?: Partial<Record<ApplicationStage, string>>
  fit?: {
    fitScore: number
    parts: Record<FitPartKey, number>
    topGap: string
    plan: string
    reachable: number
    documentId: string
    documentTitle: string | null
  }
}

export type ResumeDraft = {
  pageCount: number | null
  email: string | null
  links: string[]
  projects?: string[]
  mainSkills?: string[]
  profile: Pick<
    Profile,
    'displayName' | 'headline' | 'jobCategory' | 'tenureYears' | 'intro' | 'careers' | 'skills'
  >
}

export type { MySource, PickedFile } from '@/features/sources'

export type HubDocument = {
  id: string
  revision: number
  applicationId: string | null
  title: string
  kind: string
  template?: string
  language?: string
  status: string
  latestVersionId: string | null
  updatedAt: string
}

export type DocVersion = {
  id: string
  blocks: { id: string; text: string }[]
  content?: unknown
}

export type HubProfile = {
  headline: string
  intro: string
  careers: { company: string; role: string; startedOn: string | null; endedOn: string | null; description: string }[]
  skills: string[]
}

export type ProfileSection = 'basic' | 'intro' | 'career' | 'skills'

export type ActivitySub = 'applications' | 'calendar' | 'bookmarks' | 'follows' | 'posts'

export type OfferPerson = UserRef & { companyName?: string | null; headline?: string; kind?: 'PERSON' | 'COMPANY' }

export type ScrollUnderBar = { top?: number; onScroll?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void; lead?: ReactNode }

export type OfferBox = 'received' | 'sent'

export type ActivityList = 'applications' | 'bookmarks' | 'follows' | 'posts' | 'saved'

export type PostsView = 'mine' | 'commented' | 'saved'

export type PushDocAction = 'posting' | 'rename' | 'duplicate' | 'delete'

export type MenuItem = Omit<MenuAction, 'key' | 'onPress' | 'selected'>

export type CompanyVerificationState = 'NONE' | 'VERIFIED' | 'EXPIRED'

export type AppliedFit = {
  score: string
  parts: { label: string; value: string; pct: number; low: boolean }[]
  weakness: string | null
}

export type FailedSend = { key: string; body: string; blocked: boolean }

export type CopySource = { applicationId: string | null; title: string; kind: string; template?: string; language?: string }

export type CopyBlock = { id: string; text: string; evidenceRefs?: unknown }

export type NewCalendarEvent = Pick<CalendarEvent, 'type' | 'title' | 'startsAt'>

export type ProfilePatch = Partial<Profile> & { avatarKey?: string }

export type UploadProgress = { name: string; size: number; progress: number }

export type AvatarFile = { uri: string; fileName?: string | null; mimeType?: string | null }

export type DocRef = { id: string; fileName: string }

export type DeletableDoc = DocRef & { aiMade?: boolean }

export type IngestState = { reading: boolean; failed: boolean }

export type MutationCallbacks<T = unknown> = { onSuccess?: (data: T) => void; onError?: (error: unknown) => void }

export type DocNode = { type?: unknown; text?: unknown; content?: unknown }

export type DocSection = 'headline' | 'intro' | 'careers' | 'skills' | 'skip'

export type DeleteFlow = {
  push: string[]
  committed: string[]
  failed: { ids: string[]; bottom?: number }
  jobs: Record<string, Promise<boolean>>
  bottom?: number
  timer: { id: string; handle: ReturnType<typeof setTimeout> } | null
}

export type SourceFileActions = { remove: (id: string, push: boolean) => Promise<void>; restore: (id: string) => Promise<void> }

export type CareerDraft = {
  key: string
  company: string
  role: string
  start: string
  end: string
  current: boolean
  description: string
  saved?: { head: string; period: string }
}

export type AvatarPhoto = { uri: string; key?: string }

export type ThreadMessage = { id: string; senderId: string; body: string; createdAt: string; day: string | null }

export type ThreadItem =
  | { kind: 'msg'; key: string; m: ThreadMessage; first: boolean }
  | { kind: 'posted'; key: string }
  | { kind: 'empty'; key: 'empty' }
  | { kind: 'pending'; key: 'pending'; body: string }
  | { kind: 'failed'; key: string; f: FailedSend }

export type BubblePosting = { title: string; company: string; onPress: () => void }

export type MyTab = 'profile' | 'docs' | 'activity'

export type OfferMenuDeps = Omit<SharedOfferMenuDeps, 'toast'> & { toast: (t: ToastInput) => void }

export type SettingsPickKind = keyof typeof SETTINGS_PICKS

export type OfferMenuSectionDeps = OfferMenuDeps & { profile: (userId: string) => void; confirm: (r: ConfirmRequest) => void }

export type SettingsPickField = (typeof SETTINGS_PICK_KEY)[keyof typeof SETTINGS_PICK_KEY]

export type PickSource = { read: () => string | undefined; write: (key: string) => void }

export type SettingsPickSources = {
  theme: PickSource
  locale: PickSource
  settings: { read: (field: SettingsPickField) => string | undefined; write: (field: SettingsPickField, key: string) => void }
}

export type ThreadItemKind = ThreadItem['kind']

export type ThreadItemProps<K extends ThreadItemKind = ThreadItemKind> = {
  item: Extract<ThreadItem, { kind: K }>
  offer: Offer
  meId: string
  composerH: number
  onRetry: (f: FailedSend) => void
}

export type ViewCountSurface = 'feed' | 'detail' | 'my-posts' | 'my-all'

export type OfferItem = Offer

export type SharedSource = { fileName: string; mimeType?: string }

export type ActivityPostRowProps = { p: Post }

export type AppliedFitCardProps = { fit: AppliedFit; onPress: () => void }

export type ArchivedOffersRowProps = { count: number }

export type AvatarProps = {
  name: string
  url?: string | null
  size?: number
}

export type BlockedRowProps = { b: BlockedUser }

export type CalendarEventRowProps = { e: CalendarEvent; today: Date }

export type CareerCardProps = {
  item: CareerDraft
  expanded: boolean
  valid: boolean
  tried: boolean
  dragging: boolean
  dragY: Animated.Value
  grip: GestureResponderHandlers
  onLayout: (height: number) => void
  onToggle: () => void
  onMove: (dir: -1 | 1) => void
  onChange: (patch: Partial<CareerDraft>) => void
  onRemove: () => void
}

export type CareerItemProps = { cr: Career; last: boolean }

export type CompanyBadgeRowProps = { v: CompanyVerification }

export type CompanyVerifiedCardProps = { v: CompanyVerification }

export type CompanyVerifyRowProps = { onPress?: () => void; style?: StyleProp<ViewStyle> }

export type DocRenameSheetProps = { id: string; source?: boolean }

export type DocRowProps = { doc: MySource; live: boolean }

export type DocsEmptyProps = { onUpload: () => void }

export type DocsShellProps = ScrollUnderBar & { children: ReactNode }

export type EditBasicProps = { p: Profile }

export type EditCareerProps = { p: Profile }

export type EditInputProps = {
  invalid?: boolean
  value: string
  onChangeText: (t: string) => void
  label: string
  placeholder?: string
  multiline?: boolean
  keyboardType?: 'numbers-and-punctuation'
}

export type EditIntroProps = { p: Profile }

export type EditProfileFormProps = { section: ProfileSection; p: Profile }

export type EditSkillsProps = { p: Profile }

export type EmptyProps = { text: string; action?: string; onAction?: () => void }

export type FieldLabelProps = { children: ReactNode }

export type FitBarProps = { pct: number; low: boolean; delay: number }

export type FitRingProps = { score: string; kind?: keyof typeof FIT_RINGS }

export type FollowSearchFieldProps = { value: string; onChange: (q: string) => void }

export type FollowerRowProps = { p: Pick<Profile, 'userId' | 'displayName' | 'avatarUrl' | 'headline'> }

export type ListSkeletonProps = { count?: number }

export type ListTitleProps = {
  title: string
  count?: number
  top?: number
}

export type LogoProps = { name: string; size?: number; mono?: boolean }

export type MonthGridProps = { selected: Date; onSelect: (d: Date) => void }

export type MyPostRowProps = { p: Post }

export type NextEventCardProps = { applicationId: string }

export type OfferPostedBubbleProps = { offer: Offer; meId: string }

export type OfferPostingCardProps = { posting: OfferPosting }

export type OfferRowProps = { o: Offer; box: OfferBox; archived?: boolean }

export type OfferThreadTitleProps = { who: OfferPerson }

export type PaperBarsProps = { widths: readonly number[] }

export type PaperHeadingProps = { title: string }

export type PersonRowProps = { p: Profile; known: boolean | undefined }

export type PickRowProps = { title: string; sub: string; onPress: () => void }

export type PostingSectionProps = { title: string; items: string[] }

export type ProfileSectionProps = { title: string; onEdit: () => void; gap: number; children: ReactNode }

export type ProfileTabProps = { share?: boolean; onExport?: () => void; exporting?: boolean }

export type PushCardApplication = { company: string; title: string; fitScore?: number | null }

export type PushCardProps = { doc: HubDocument; application: PushCardApplication | null }

export type PushDocCareerProps = { cr: HubProfile['careers'][number]; last: boolean }

export type PushDocLineProps = { doc: HubDocument; application: Application | null }

export type PushDocRenameSheetProps = { id: string }

export type PushDocSectionProps = { title: string; onEdit?: () => void; gap?: number; children: ReactNode }

export type PushDocsPreviewProps = { docs: HubDocument[] }

export type RadioRowProps = { label: string; on: boolean; onPress: () => void }

export type RenameSheetProps = {
  title: string
  current: string | undefined
  pending: boolean
  onRename: (next: string) => void
}

export type ResumePaperProps = { d: ResumeDraft }

export type RowProps = {
  children: ReactNode
  onPress?: () => void
  label?: string
  top?: boolean
}

export type SectionHeadProps = { title: string; link?: string; onLink?: () => void; top?: number }

export type SeeAllRowProps = { label: string; onPress: () => void; divided?: boolean }

export type SelectFieldProps = { label: string; value: string; actions: MenuAction[] }

export type SettingsShellProps = { title: string; children: ReactNode }

export type SettingsToggleProps = { field: keyof Settings; label: string; settings: Settings; set: (patch: Partial<Settings>) => void }

export type SheetHeaderProps = {
  title: string
  onSave: () => void
  saving?: boolean
  canSave?: boolean
}

export type SheetPushedProps = { value: boolean; children: ReactNode }

export type SourceRenameSheetProps = { id: string }

export type StageStepsProps = { a: ApplicationDetail }

export type StageTrackerProps = { a: ApplicationDetail }

export type TextActionProps = {
  label: string
  bold?: boolean
  onPress: () => void
}

export type ThreadBubbleProps = { body: string; at?: string; mine: boolean; faded?: boolean; onPress?: () => void; posting?: BubblePosting }

export type ThreadDayLabelProps = { day: string | null }

export type ThreadFailedProps = { f: FailedSend; onRetry: () => void }

export type UploadRowProps = { upload: UploadProgress; onCancel: () => void }

export type Option<K extends string = string> = { key: K; label: string }

export type VisibilityOption = Option<Settings['careerStatusVisibility']> & { sub: (followers: number) => string }

export type SettingsPickGroup = { title: string; items: readonly Option[] }

export type ActivityEmptyCopy = { title: string; action: string; href: string }

export type StageFlowStep = { step: number; headline: string }

export type NotifyKey = keyof Pick<Settings, 'notifyDeadline' | 'notifyOffer' | 'notifyComment' | 'notifyAiDone' | 'notifyApplicationStage'>

export type KeyedMenuItem<K extends string> = MenuItem & { key: K }

export type PushDocGroup = { key: string; actions: PushDocAction[] }

export type CalendarStatus = { calendarStatus: string }

export type MemoryEdit = { id: string; text: string }

export type ProfileConversion = { documentId: string; jobId?: string }

export type DocumentIdResult = Pick<ProfileConversion, 'documentId'>

export type CompanyMailCode = { email: string; code: string }

export type DocRevision = Pick<HubDocument, 'id' | 'revision'>

export type NewLink = { url: string; kind?: LinkKind; aiRead: boolean }

export type OfferReplyCallbacks = { accepted: () => void; acceptFailed?: (error: unknown) => void; declineFailed?: (error: unknown) => void }

export type CancellableUpload = { file: PickedFile; isCancelled: () => boolean }

export type CopyVersion = { content?: unknown; blocks?: CopyBlock[] }

export type DocumentList = { data: HubDocument[] }

export type ActivityTabProps = { sub: ActivitySub; onSub: (s: ActivitySub) => void } & ScrollUnderBar

export type DocItem = { item: MySource }

export type ThreadItemComponents = { [K in ThreadItemKind]: ComponentType<ThreadItemProps<K>> }

export type UploadRun = { cancelled: boolean }

export type PendingCareerDelete = { key: string; toast: number }

export type AccountAuth = { signOut: () => Promise<unknown>; deleteAccount: () => Promise<unknown> }

export type CalendarDayState = { day: Date }

export type DocImportState = { requested: boolean }

export type DocDeleteState = { doc: DocRef | null }

export type PendingDeleteState = { hidden: string[] }

export type WorkConditionsSource = { workConditions?: unknown }

export type PostingPlace = { location: string; employmentType?: string | null }

export type CareerSpan = { company: string; endedOn: string | null }

export type CareerName = Pick<CareerDraft, 'company' | 'role'>

export type Timestamped = { createdAt: string }

export type FollowSearchable = { displayName: string; headline: string }

export type DocLine = { heading: boolean; text: string }

export type PagedTotal = { page: { total?: number } }

export type OfferListResult = { data?: PagedTotal & { data: unknown[] } }

export type PostsMenuState = { view: PostsView; sort: MyPostsSort }

export type PostsMenuPick = { view: (v: PostsView) => void; sort: (s: MyPostsSort) => void }

export type PushDocMenuDoc = { hasPosting: boolean }

export type OfferBadge = { label: string; solid: boolean }

export type OfferStatusRef = { status: string }

export type OfferRowRef = OfferStatusRef & { id: string }

export type ProfileCountSource = { followingCount?: number; followerCount?: number; postCount?: number }

export type JobTenure = { jobCategory?: string | null; tenureYears: number | null }

export type PushCardLines = { company: string; title: string; score: string; doc: string }

export type AppliedMark = { appliedAt?: string | null }

export type PostingApplied = { applied?: boolean }

export type ThreadSendState = { pending: string | null; failed: FailedSend[] }
