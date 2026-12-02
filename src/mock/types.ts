import type { A2uiFrame, BotContract, CompanyVerification, ConversationTurn, LinkKind, PostCategory, Posting, Profile, Settings, Source, StreamEvent, UserLink, UserMemory } from '@push/api-client'
import type { ChatRunEngine, ResolveRun, SendRun, Step } from '@/features/chat'
import type { CalendarEvent, HubDocument } from '@/features/my'

export type MockRequest = { method: string; path: string; query: URLSearchParams; body: unknown; params: Record<string, string> }

export type MockHandler = (req: MockRequest) => unknown | Promise<unknown>

export type MockRoute = { method: string; re: RegExp; keys: string[]; handler: MockHandler }

export type Rule = { kind: 'hang' | 'fail' | 'empty'; method: string; re: RegExp }

export type When = number | string

export type MockMessage = {
  id: string
  turn: string
  role: 'USER' | 'ASSISTANT'
  text: string
  at: When
  attachments?: BotContract.Attachment[]
  changeId?: string
  sources?: BotContract.Attachment[]
  snippet?: string
}

export type MockCard = {
  id: string
  turn: string
  for: 'answer' | 'confirm'
  title: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  at: When
  expiresAt: When | null
  options: { id: string; label: string; desc?: string }[]
  recommended?: string
  summary?: string
}

export type MockJob = { turn: string; at: When; status: 'QUEUED' | 'RUNNING'; statuses: { phase?: 'queued' | 'thinking' | 'working'; text: string }[] }

export type MockAllowedSite = { id: string; host: string; at: string; kind: BotContract.AllowedSite['kind'] }

export type BotFixture = {
  bot: Pick<BotContract.Bot, 'id' | 'kind' | 'displayName' | 'companyName' | 'color' | 'postingId' | 'notificationsMuted' | 'revision'> & { createdAt: When }
  detail: { posting: { id: string; title: string; deadlineIn: number | null; closed: boolean } | null; fit: { score: number } | null; materialCount?: number; allowed?: MockAllowedSite[] }
  readAt: When | null
  messages: MockMessage[]
  cards: MockCard[]
  job: MockJob | null
  older?: boolean
  failedAt?: When
  unread?: boolean
}

export type MockCompany = { id: string; name: string; color: BotContract.BotColor; postingId: string | null; companyName?: string; createdAt?: When }

export type BotPlan = BotContract.BotLimit['plan']

export type MockSchedule = Omit<BotContract.BotSchedule, 'nextRunAt'>

export type MockTerms = { version: string; age14At: string | null; serviceTermsAt: string | null; privacyAt: string | null; marketing: boolean; marketingAt: string | null }

export type ChatFrame = Step['frame']

export type ChatCard = A2uiFrame

export type RunBody = Omit<SendRun, 'kind'> & Partial<Pick<ResolveRun, 'resolve'>>

export type MockMaterial = BotContract.Material

export type MockMaterialSection = BotContract.MaterialSection

export type MockMaterialKind = BotContract.MaterialKind

export type MockLinkKind = Extract<MockMaterial, { kind: 'link' }>['linkKind']

export type MockFlag = readonly [string, () => void]

export type MockPattern = readonly [RegExp, (m: RegExpExecArray) => void]

export type MockAccount = { ultra: boolean; spent: boolean; few: boolean; closed: boolean; run?: string; once?: boolean }

export type MockChatLive = { openGate: (() => void) | null; holdStop: boolean; engine: ChatRunEngine | null }

export type MockProfileChange = { before: Partial<Profile>; undone: boolean; createdAt: string }

export type MockPostingRow = Partial<Omit<Posting, 'deadline'>> & Pick<Posting, 'id' | 'company' | 'title' | 'location' | 'careerMin'> & { deadlineIn: number | null }

export type MockHubProfileRow = Pick<Profile, 'userId' | 'displayName' | 'headline' | 'tenureYears' | 'careerStatus'> & Partial<Profile>

export type MockSearchKind = 'postings' | 'people' | 'posts'

export type MockTurnEvent = BotContract.TurnEvent

export type MockUnstamped = MockTurnEvent extends infer E ? (E extends unknown ? Omit<E, 'seq' | 'at'> : never) : never

export type MockFrame = BotContract.StreamEvent

export type MockWebPlan = 'FREE' | 'ULTRA'

export type MockDeadlineEntry = { event: CalendarEvent; applied: boolean }

export type MockFixtureName =
  | 'approval-edit'
  | 'approval-edit-answered'
  | 'approval-site'
  | 'approval-tool'
  | 'approval-tool-answered'
  | 'choice-multiple'
  | 'choice-multiple-answered'
  | 'choice-sections'
  | 'choice-sections-answered'
  | 'choice-single'
  | 'choice-single-answered'
  | 'choice-templates'
  | 'diff'
  | 'fit'
  | 'fit-boost'
  | 'fit-locked'
  | 'paper'
  | 'plan-feedback'
  | 'plan-strategy'
  | 'result'
  | 'result-profile'
  | 'result-save-failed'
  | 'todo'

export type MockToolFrame = Extract<StreamEvent, { type: 'tool' }>

export type MockExtRun = { todo?: string[]; fileName?: string; saved?: boolean; bare?: boolean }

export type MockRunPlan = 'FREE' | 'PRO' | 'ULTRA'

export type MockNextSteps = Record<string, (choice: number, labels: string[]) => Step[]>

export type MockPicked = { steps: Step[]; labels?: string[] }

export type MockStreamHunk = { line: number; sign: '' | '+' | '-'; text: string }

export type MockDiffLine = Omit<MockStreamHunk, 'line'>

export type MockChoice = { id: string; label: string; desc?: string; recommended?: boolean }

export type MockChoiceOptions = { recommended?: number; multiple?: boolean; submit?: string }

export type MockStoredCard = { id: string; for: 'answer' | 'confirm'; title: string; options: MockChoice[]; recommended?: string; summary?: string }

export type MockCardKind = 'approval' | 'choice'

export type MockConsentBody = { referenceData?: boolean }

export type MockTermsBody = { marketing?: boolean }

export type MockLinkBody = { url: string; kind?: LinkKind; title?: string; aiRead?: boolean }

export type MockLinkRow = Omit<UserLink, 'createdAt'> & { agoMin: number }

export type MockStoredEvent = ConversationTurn['events'][number]

export type MockUnseqEvent = MockStoredEvent extends infer E ? (E extends unknown ? Omit<E, 'seq'> : never) : never

export type MockFromType = 'user' | 'notice' | 'agentText'

export type MockSeedKind = 'thread' | 'done' | 'resume' | 'sent'

export type MockStampedFrame = A2uiFrame & { seq?: number; at?: string; turn?: string }

export type MockChoiceQuestion = { choices?: { id: string }[] }

export type MockScriptCursor = { steps?: Step[]; at: number }

export type MockCancelResult = { resumable: boolean }

export type MockEndedOutcome = { kind: 'expired' | 'failed'; at: number }

export type MockLinkedPreview = Omit<Extract<BotContract.LinkPreview, { status: 'found' }>, 'status' | 'host' | 'deadline'> & { deadlineIn: number }

export type MockUrlBody = { url?: unknown }

export type MockBotState = { fixtures: BotFixture[]; plan: BotPlan; seq: number; schedules: MockSchedule[] }

export type MockReadBody = { all?: boolean; ids?: string[] }

export type MockCodeBody = { code?: string }

export type MockOfferBody = { message?: string; postingId?: string }

export type MockMaterialKey = { kind: MockMaterialKind; id: string }

export type MockContact = { phone: string | null; email: string | null; loginEmail: string | null }

export type MockMail = { to: string | null; companyTo: string | null; verification: CompanyVerification | null }

export type MockPhoneBody = { phone: string; moveDocuments?: boolean }

export type MockEmailBody = { email?: string }

export type MockBadgeBody = { showBadge?: boolean }

export type MockDocumentsState = { documents: HubDocument[] }

export type MockBlockedUser = { displayName: string; createdAt: string }

export type MockUserIdBody = { userId?: unknown }

export type MockReplyBody = { reply?: string }

export type MockMessageBody = { body: string }

export type MockProfileState = { profile: Profile }

export type MockProfilePatch = Partial<Profile> & { avatarKey?: string }

export type MockSettingsState = { settings: Settings; memories: UserMemory[] }

export type MockTextBody = { text?: unknown }

export type MockDeviceBody = { token?: unknown; platform?: unknown }

export type MockSource = Source & { jobId?: string }

export type MockSourcesState = { sources: MockSource[] }

export type MockFileNameBody = { fileName?: unknown }

export type MockFileNameInput = { fileName: string }

export type MockUploadPart = { name?: string; type?: string; size?: number; fieldName?: string }

export type MockMultipartBody = { getParts?: () => MockUploadPart[] }

export type MockSortable = { viewCount: number; commentCount: number }

export type MockScenario = { prefix: string; labels: string[]; verified?: boolean }

export type MockServerState = { rules: Rule[] }

export type MockNativeRequest = { _bodyFormData?: FormData }

export type MockPagedBody = { page?: Record<string, unknown> }

export type MockResult = { status: number; body: unknown }

export type MockPostBody = { category: PostCategory; title: string; body: string; imageKeys: string[] }

export type MockCommentBody = { body: string; parentId?: string }
