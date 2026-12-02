import type { ApplicationStage, MyPostsSort, Settings, Tone } from '@push/api-client'
import { LEGAL_OPERATOR, OFFER_MENU_COPY, businessLines } from '@push/shared'
import { TOAST_CTA_OFFSET, TOAST_MS } from '@/shared/components/constants'
import type { ThemeChoice } from '@/theme'
import { palette, radius, spacing, type as fontScale } from '@/theme/tokens'
import { ROUTES } from '@/shared/navigation/routes'
import type {
  ActivityEmptyCopy,
  ActivityList,
  ActivitySub,
  CalendarEventType,
  FitPartKey,
  KeyedMenuItem,
  MenuItem,
  MyTab,
  NotifyKey,
  Option,
  PostsView,
  PushDocAction,
  PushDocGroup,
  SettingsPickGroup,
  StageFlowStep,
  VisibilityOption,
} from './types'

export { CAREER_STATUSES, EMPLOYMENT_TYPES, JOB_CATEGORIES, POST_CATEGORIES } from '@push/api-client'
export const ACTIVITY_LIST_PAD = 40
export const THEME_CHOICES: readonly Option<ThemeChoice>[] = [
  { key: 'light', label: '라이트' },
  { key: 'dark', label: '다크' },
  { key: 'system', label: '시스템' },
]
export const SHEET_SWAP_MS = 400
export const UNDO_MS = TOAST_MS.action
export const DELETE_FLOW_KEY = 'my.delete-with-undo'
export const PUSH_CARD_WIDTH = 242
export const NEXT_EVENT_DAYS = 90
export const FOLLOW_PREVIEW = 5
export const POST_PREVIEW = 4

export const AVATAR_TEXT: Record<number, number> = { 36: 13, 44: 14, 48: 15, 56: 18, 64: 20, 84: 26 }

export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export const EVENT_TYPES: Option<CalendarEventType>[] = [
  { key: 'INTERVIEW', label: '면접' },
  { key: 'DEADLINE', label: '마감' },
  { key: 'FOLLOW_UP', label: '후속 연락' },
  { key: 'COFFEE_CHAT', label: '커피챗' },
  { key: 'CUSTOM', label: '직접 추가' },
]

export const SKILL_CATALOG = [
  'Java',
  'Kotlin',
  'Spring Boot',
  'Spring Batch',
  'JPA',
  'QueryDSL',
  'MySQL',
  'PostgreSQL',
  'Oracle',
  'MongoDB',
  'Redis',
  'Elasticsearch',
  'Kafka',
  'RabbitMQ',
  'gRPC',
  'GraphQL',
  'Rest Docs',
  'Go',
  'Python',
  'Django',
  'FastAPI',
  'Node.js',
  'NestJS',
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'Next.js',
  'Vue.js',
  'Swift',
  'SwiftUI',
  'Android',
  'Flutter',
  'AWS',
  'GCP',
  'Azure',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Jenkins',
  'GitHub Actions',
  'Airflow',
  'Spark',
  'Hadoop',
  'SQL',
  'PyTorch',
  'TensorFlow',
  'Figma',
  '데이터 분석',
  '부하 테스트',
]

const DOC_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

export const AVATAR_IMAGE_OPTIONS = {
  mediaTypes: ['images' as const],
  allowsEditing: true,
  aspect: [1, 1] as [number, number],
  quality: 0.8,
}

export const RESUME_DOCUMENT_OPTIONS = { type: DOC_TYPES, copyToCacheDirectory: true }
export const MAX_BYTES = 20 * 1024 * 1024

export const TONES: Option<Tone>[] = [
  { key: 'as_is', label: '그대로' },
  { key: 'professional', label: '전문적인' },
  { key: 'confident', label: '자신감 있는' },
  { key: 'concise', label: '간결한' },
  { key: 'technical', label: '기술 중심' },
  { key: 'friendly', label: '친근한' },
]
const CONTACT: Option<Settings['contactVisibility']>[] = [
  { key: 'accepted', label: '제안 수락한 사람만' },
  { key: 'everyone', label: '모두에게' },
]
export const VISIBILITY: VisibilityOption[] = [
  { key: 'everyone', label: '모두에게', sub: () => 'Push를 쓰는 모든 사람' },
  { key: 'followers', label: '팔로워에게만', sub: (n) => `나를 팔로우한 사람 ${n}명` },
  { key: 'private', label: '나만 보기', sub: () => '허브 목록과 필터에서도 빠져요' },
]
export const LANGS: Option<Settings['locale']>[] = [
  { key: 'ko', label: '한국어' },
  { key: 'en', label: 'English' },
]
export const SETTINGS_PICKS = {
  locale: { title: '언어', items: LANGS },
  theme: { title: '테마', items: THEME_CHOICES },
  career: { title: '커리어 상태', items: VISIBILITY },
  contact: { title: '누구에게 연락처를 보여 줄까요?', items: CONTACT },
  tone: { title: 'Bot이 어떤 말투로 쓸까요?', items: TONES },
} as const satisfies Record<string, SettingsPickGroup>
export const NOTIFY_SUB: Partial<Record<keyof Settings, string>> = {
  notifyDeadline: '북마크한 공고 마감 3일 전',
  notifyAiDone: '앱을 닫아도 끝나면 알려 드려요',
}
export const LOGIN_LABEL: Record<string, string> = {
  google: 'Google 계정으로 로그인',
  apple: 'Apple 계정으로 로그인',
  github: 'GitHub 계정으로 로그인',
  phone: '전화번호로 로그인',
  email: '이메일로 로그인',
}

export const INGEST_TEXT = { reading: '읽는 중', failed: '읽지 못했어요' } as const

export const PROFILE_NAME_TOP = 6
export const PROFILE_ACTIONS_TOP = 10

export const SUPPORT_MAIL = `mailto:${LEGAL_OPERATOR.contactEmail}`
export const BUSINESS_TITLE = '사업자 정보'
export const BUSINESS_LINES = businessLines(LEGAL_OPERATOR)

export const COMPANY_TITLE = '회사 인증'
export const COMPANY_HEADING = '지금 다니는 회사의 메일로 인증해 주세요'
export const COMPANY_BODY = '인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있고, 프로필에 재직 인증 배지가 붙어요. 회사 메일 주소는 다른 사람에게 보이지 않아요.'
export const COMPANY_EMAIL = '회사 메일'
export const COMPANY_EMAIL_PLACEHOLDER = 'name@company.com'
export const COMPANY_DONE = '회사 인증을 마쳤어요'
export const COMPANY_REMOVE = '인증 해제하기'
export const COMPANY_REMOVE_TITLE = '회사 인증을 해제할까요?'
export const COMPANY_REMOVE_BODY = '재직 인증 배지가 사라지고, 회사 숨기기는 가입한 메일로만 판단해요.'
export const COMPANY_REMOVED = '회사 인증을 해제했어요'
export const COMPANY_EXPIRED_NOTE = '인증한 지 1년이 지나서 만료됐어요. 회사 메일로 다시 인증해 주세요.'
export const COMPANY_BADGE = '프로필에 배지 보이기'
export const COMPANY_BADGE_FAILED = '배지 설정을 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.'
export const COMPANY_NO_BADGE_NOTE = '이 회사는 아직 Push에 없어서 배지는 붙지 않아요. 회사 숨기기에는 바로 쓰여요.'
export const COMPANY_FREE_MAIL = '회사 메일로만 인증할 수 있어요.'
export const COMPANY_EMAIL_IN_USE = '다른 계정에서 이미 인증한 메일이에요.'
export const COMPANY_ERROR_LINES: Readonly<Record<string, string>> = { FREE_MAIL_DOMAIN: COMPANY_FREE_MAIL, EMAIL_IN_USE: COMPANY_EMAIL_IN_USE }

export const MB = 1024 * 1024
export const EVENT_DEFAULT_MS = 3_600_000
export const DEFAULT_TIME_ZONE = 'UTC'
export const LIST_LIMIT = 50
export const LONG_LIST_LIMIT = 100
export const FIRST_PAGE = { limit: LIST_LIMIT }
export const CALENDAR_CONNECTED = 'CONNECTED'
export const DOCUMENT_ARCHIVED = 'ARCHIVED'
export const REFERENCED_BY_EVIDENCE = 'REFERENCED_BY_EVIDENCE'
export const REAUTH_REQUIRED = 'REAUTH_REQUIRED'
export const CONFLICT_STATUS = 409
export const RECENT_POST_DAYS = 2
export const UPLOAD_TICK_MS = 200
export const UPLOAD_START = 0.05
export const UPLOAD_CEILING = 0.9
export const UPLOAD_EASE = 0.12
export const AVATAR_FILE_NAME = 'avatar.jpg'
export const AVATAR_MIME = 'image/jpeg'
export const AVATAR_FORM_FIELD = 'file'
export const COPY_TITLE_MAX = 300
export const COPY_SUFFIX = ' 사본'
export const COPY_DEFAULT_TEMPLATE = 'SIMPLE'
export const COPY_DEFAULT_LANGUAGE = 'ko'
export const DOC_TITLE_MAX = 40
export const PUSH_PREVIEW = 3

export const MY_ROUTES = {
  pushDocs: '/docs/push',
  editProfileBasic: '/edit-profile/basic',
  settingsCompany: '/settings/company',
  settingsCareer: '/settings/career',
  settingsBlocked: '/settings/blocked',
  settingsLegal: '/settings/legal',
  settingsPick: '/settings/pick',
  calendar: '/activity/calendar',
  addEvent: '/activity/add-event',
  follows: '/activity/follows',
  archivedOffers: '/offers/archived',
  offers: '/offers',
  pushDoc: '/docs/push/[id]',
} as const

export const ALERT_RETRY_BODY = '잠시 뒤에 다시 해 주세요.'
export const ALERT_RETRY_TRY_BODY = '잠시 뒤에 다시 시도해 주세요.'
export const CONVERT_FAILED = '지원용 프로필을 만들지 못했어요'
export const SET_BASE_FAILED = '기본 프로필로 바꾸지 못했어요'
export const SETTINGS_FAILED = '설정을 바꾸지 못했어요'
export const UPDATE_FAILED = '바꾸지 못했어요'
export const MEMORY_UPDATE_FAILED = '기억을 고치지 못했어요'
export const MEMORY_REMOVE_FAILED = '기억을 지우지 못했어요'
export const LINK_ADD_FAILED = '추가하지 못했어요'
export const LINK_ADD_FAILED_BODY = '링크 주소를 확인해 주세요.'
export const SAVE_FAILED = '저장하지 못했어요'
export const SAVE_FAILED_BODY = '잠시 뒤에 다시 저장해 주세요.'
export const ACCEPT_FAILED = '수락하지 못했어요'
export const DECLINE_FAILED = '거절하지 못했어요'
export const UPLOAD_FAILED = '파일을 올리지 못했어요'
export const UPLOAD_FAILED_BODY = '네트워크를 확인하고 다시 올려 주세요.'

export const SKILL_ORDER_HINT = '길게 누르면 앞으로 옮겨요. 앞의 5개가 허브 목록에 보여요.'
export const PROFILE_COUNT_LABELS = { following: '팔로잉', followers: '팔로워', posts: '게시글' } as const

export const DELETE_DOC_COPY = {
  title: '이 서류를 삭제할까요?',
  confirm: '삭제',
  cancel: '취소',
  toast: '서류를 삭제했어요',
  undo: '되돌리기',
  failed: '서류를 삭제하지 못했어요',
} as const
export const DELETE_REFERENCED = '경력 기록에서 쓰고 있어 지울 수 없어요'
export const RESTORE_FAILED = '되돌리지 못했어요'
export const DELETE_FAILED_BODY = '잠시 후 다시 시도해 주세요.'

export const careerDeleteCopy = {
  title: '이 경력을 삭제할까요?',
  confirm: '삭제',
  toast: '경력을 삭제했어요',
  undo: '되돌리기',
} as const
export const CAREER_DELETE_FALLBACK = '이'

export const SIZE_LIMIT = {
  title: `${MAX_BYTES / MB}MB까지 올릴 수 있어요`,
  body: '크기를 줄여서 다시 올려 주세요.',
} as const

export const DOC_TO_PROFILE_COPY = {
  action: '만들기',
  title: '지원용 프로필로 만들까요?',
  body: '이 이력서로 지원용 프로필을 새로 만들어요. 내 프로필(기본)은 바뀌지 않아요.',
} as const

export const SET_BASE_COPY = {
  action: '기본 프로필로 설정',
  close: '닫기',
  confirm: '적용',
  body: '허브에 보이는 내 프로필(기본)이 이 지원용 프로필의 내용으로 바뀌어요.',
} as const

export const EMPTY_CTA = {
  applications: { title: '아직 지원한 공고가 없어요.', action: '채용공고 보기', href: ROUTES.jobs },
  bookmarks: { title: '북마크한 공고가 없어요.', action: '채용공고 보기', href: ROUTES.jobs },
  follows: { title: '아직 팔로우한 사람이 없어요.', action: '허브 둘러보기', href: ROUTES.hub },
  posts: { title: '아직 쓴 글이 없어요.', action: '글쓰기', href: ROUTES.compose },
  saved: { title: '아직 저장한 글이 없어요.', action: '소셜 둘러보기', href: ROUTES.social },
} as const satisfies Record<ActivityList, ActivityEmptyCopy>

export const STAGE_LABELS = ['지원', '서류 통과', '면접', '결과'] as const

export const STAGE_FLOW: Record<string, StageFlowStep> = {
  SCREENING: { step: 1, headline: '서류 통과' },
  INTERVIEW: { step: 2, headline: '면접 진행 중' },
  OFFER: { step: 3, headline: '합격' },
  ACCEPTED: { step: 3, headline: '합격' },
  REJECTED: { step: 3, headline: '불합격' },
  WITHDRAWN: { step: 3, headline: '불합격' },
}
export const STAGE_FLOW_START = { step: 0, headline: '지원함' } as const

export const INTERVIEW_PREP = 'Bot으로 면접 준비'
export const APPLICATION_LOAD_FAILED = '지원 내역을 불러오지 못했어요'
export const LOAD_FAILED = '불러오지 못했어요'
export const CALENDAR_ADD = '일정 추가하기'
export const OFFER_DECLINE = '거절'
export const OFFER_FAIL = '잠시 뒤에 다시 보내 주세요.'
export const OFFER_FAIL_TITLE = '메시지를 보내지 못했어요'
export const OFFER_FAIL_LINE = `${OFFER_FAIL_TITLE}. ${OFFER_FAIL}`
export const OFFER_BLOCKED_TITLE = '메시지를 보낼 수 없어요'
export const OFFER_BLOCKED_COMPOSER = '이 대화에는 더 이상 메시지를 보낼 수 없어요.'
export const OFFER_ARCHIVED_NOTE = '보관한 제안은 받은 제안 목록과 알림에서 빠져요. 열어서 보관을 풀 수 있어요.'
export const OFFER_ARCHIVED_ROW = '보관한 제안'
export const OFFER_ARCHIVED_BADGE = '보관함'
export const OFFER_FAILED = OFFER_MENU_COPY.failed
export const OFFER_UNDO = OFFER_MENU_COPY.undo
export const PROFILE_COUNT_BOX = { following: 'following', followers: 'followers', posts: 'mine' } as const
export const PROFILE_DETAIL_TOP = spacing[6] - 17
export const PROFILE_LOADING_ROWS = {
  count: 4,
  lead: { size: 48, radius: radius.pill },
  lines: [
    { width: '60%', height: 16 },
    { width: '40%', height: 12 },
  ],
} as const
export const OFFER_TOAST_BOTTOM = { bar: TOAST_CTA_OFFSET, plain: spacing[5] } as const
export const OFFER_EMPTY_ACTION = '허브 프로필 다듬기'
export const RETRY_LABEL = '다시 시도'
export const PUSH_DOCS_TITLE = 'Push 프로필'
export const UPLOADS_TITLE = '올린 파일'

export const NOTIFICATION_ROWS: Option<NotifyKey>[] = [
  { key: 'notifyDeadline', label: '마감 임박 공고' },
  { key: 'notifyOffer', label: '제안 받음' },
  { key: 'notifyComment', label: '댓글과 답글' },
  { key: 'notifyAiDone', label: 'Bot 작업 완료' },
  { key: 'notifyApplicationStage', label: '지원 상태 변경' },
]

export const RESTORE_PURCHASES_LABEL = '구매 복원'
export const AGENT_TITLE = 'Bot'
export const AGENT_NOTE = '마이 › 서류와 북마크 공고를 Bot이 읽어서 이력서를 고쳐요. 끄면 매번 직접 첨부해야 해요.'
export const READ_FILES_ROW: Option<keyof Pick<Settings, 'allowAiReadMyFiles'>> = { key: 'allowAiReadMyFiles', label: '내 자료 읽기 허용' }
export const REFERENCE_LABEL = '참고 데이터 제공'
export const REFERENCE_SUB = 'Bot을 쓰려면 켜 두어야 해요'
export const HIDE_COMPANY_FALLBACK = '지금 다니는 회사'
export const WITHDRAW_BODY = '30일 안에 다시 로그인하면 복구돼요. 구독은 스토어에서 따로 해지해 주세요.'
export const PREVIEW_HEADINGS = ['경력', '프로젝트', '기술 스택'] as const

export const CAREER_ROW_LABEL: Record<Settings['careerStatusVisibility'], string> = {
  everyone: '커리어 상태 모두 공개',
  followers: '커리어 상태 팔로워에게만 공개',
  private: '커리어 상태 나만 보기',
}
export const CONTACT_ROW_LABEL = { everyone: '연락처는 모두에게', accepted: '연락처는 제안 수락한 사람만' } as const

export const APPLIED_FIT_LABEL = '적합도 자세히 보기 · Bot으로 이동'
export const APPLIED_FIT_TITLE = '내 적합도'
export const FIT_PARTS: readonly (readonly [FitPartKey, string])[] = [
  ['techStack', '기술 스택'],
  ['experienceLink', '경험 연관성'],
  ['keyword', '키워드'],
]
export const FIT_OPEN_PLANS = ['PRO', 'ULTRA'] as const
export const FIT_LOW = 5

export const BLOCKED_COPY = {
  title: '차단한 사람',
  intro: '차단한 사람은 나에게 제안이나 메시지를 보낼 수 없어요.',
  note: '차단을 풀면 이 사람이 보낸 지난 제안이 받은 제안 목록에 다시 보여요. 차단하거나 풀어도 상대에게는 알리지 않아요.',
  empty: '차단한 사람이 없어요.',
  unblock: '차단 해제',
} as const


export const DOC_RENAME_COPY = {
  title: '서류 이름 바꾸기',
  fileTitle: '서류 이름 바꾸기',
  description: '서류 목록과 지원할 때 이 이름으로 보여요.',
  field: '서류 이름',
  placeholder: '서류 이름을 입력하세요',
  clear: '모두 지우기',
  save: '적용',
  failed: '서류 이름을 바꾸지 못했어요',
} as const

export const DOC_COPY_COPY = { done: '서류를 복제했어요', failed: '서류를 복제하지 못했어요' } as const

export const BLOCK_CONFIRM = { body: '제안과 메시지를 더 받지 않아요. 상대에게는 알리지 않아요.', confirm: '차단' } as const

export const OFFER_ACTIONS = {
  profile: { label: OFFER_MENU_COPY.profile, systemImage: 'person', icon: 'user' },
  archive: { label: OFFER_MENU_COPY.archive, systemImage: 'archivebox', icon: 'archive' },
  unarchive: { label: OFFER_MENU_COPY.unarchive, systemImage: 'tray.and.arrow.up', icon: 'archive' },
  report: { label: OFFER_MENU_COPY.report, systemImage: 'flag', icon: 'flag' },
  block: { label: OFFER_MENU_COPY.block, systemImage: 'nosign', icon: 'block', destructive: true },
} as const

export const POSTS_VIEWS: KeyedMenuItem<PostsView>[] = [
  { key: 'mine', label: '내가 쓴 글', systemImage: 'square.and.pencil', icon: 'edit' },
  { key: 'commented', label: '댓글 단 글', systemImage: 'bubble.left', icon: 'chat' },
  { key: 'saved', label: '저장한 글', systemImage: 'bookmark', icon: 'bookmark' },
]

export const POSTS_SORTS: KeyedMenuItem<MyPostsSort>[] = [
  { key: 'latest', label: '최신순', systemImage: 'clock', icon: 'clock' },
  { key: 'views', label: '조회 많은 순', systemImage: 'eye', icon: 'eye-2' },
  { key: 'comments', label: '댓글 많은 순', systemImage: 'bubble.left', icon: 'chat' },
]

export const POSTS_MENU_TITLES = { view: '보기', sort: '정렬' } as const

export const PUSH_DOC_ITEMS: Record<PushDocAction, MenuItem> = {
  posting: { label: '공고 보기', systemImage: 'doc.text.magnifyingglass', icon: 'ext' },
  rename: { label: '이름 바꾸기', systemImage: 'pencil.line', icon: 'edit' },
  duplicate: { label: '복제하기', systemImage: 'doc.on.doc', icon: 'copy' },
  delete: { label: '삭제하기', systemImage: 'trash', icon: 'delete', destructive: true },
}

export const PUSH_DOC_GROUPS: PushDocGroup[] = [
  { key: 'doc', actions: ['posting', 'rename', 'duplicate'] },
  { key: 'danger', actions: ['delete'] },
]

export const PUSH_DOC_POSTING_ONLY: readonly PushDocAction[] = ['posting', 'duplicate']

export const FILE_MENU_COPY = { rename: '이름 변경', remove: '서류 삭제하기' } as const

export const IMPORT_MENU_COPY = { title: '서류 가져오기', file: '파일에서 고르기', bot: 'Bot 채팅에서 새로 만들기' } as const

export const ACTIVITY_SUBS: Option<ActivitySub>[] = [
  { key: 'applications', label: '지원활동' },
  { key: 'calendar', label: '캘린더' },
  { key: 'bookmarks', label: '북마크' },
  { key: 'follows', label: '팔로우' },
  { key: 'posts', label: '게시글' },
]

export const ACTIVITY_COPY = {
  applied: '지원한 공고',
  following: '팔로잉',
  mine: '내가 쓴 글',
  bookmarks: '북마크한 공고',
  unbookmark: '북마크 해제',
  comments: '댓글',
  views: '조회',
} as const

export const DOCS_TAB_COPY = {
  emptyTitle: '아직 Push 프로필이 없어요',
  emptyBody: 'Bot 채팅에서 지원할 공고에 맞춘\nPush 프로필을 만들어 보세요.',
  fromChat: 'Bot 채팅에서 만들기',
  upload: '가진 이력서 올리기',
  register: '파일 등록',
  uploading: '올리는 중',
  cancel: '취소',
  more: '더 보기',
  fitOutOf: '적합도 10점 만점에',
} as const

export const DOCS_PUSH_PREVIEW = 3
export const UPLOADS_TITLE_TOP = 32
export const BYTES_PER_MB_DISPLAY = 1_000_000
export const PERCENT = 100

export const PROFILE_TAB_COPY = {
  intro: '소개',
  career: '경력',
  skills: '기술 스택',
  editBasic: '기본 정보 편집',
  export: '내보내기',
  share: '공유',
  edit: '편집',
  emptyIntro: '아직 소개가 없어요. 3~4문장으로 나를 소개해 보세요.',
  emptyCareer: '아직 등록한 경력이 없어요.',
  emptySkills: '아직 등록한 기술이 없어요.',
} as const

export const STAGE_TRACKER_COPY = { applied: '지원', month: '월' } as const

export const CALENDAR_COPY = {
  openCalendar: '달력 열기',
  addLabel: '일정 추가',
  add: '추가',
  googleOn: 'Google 캘린더 연결됨',
  googleOff: 'Google 연결 안 됨',
  empty: '이날은 일정이 없어요.',
  deadline: '마감',
  hours: '시간',
  minutes: '분',
} as const

export const MINUTE_MS = 60_000
export const MINUTES_PER_HOUR = 60

export const OFFER_ROW_COPY = { unread: '안 읽음' } as const

export const FIT_BAR_DELAY = 150
export const FIT_BAR_STAGGER = 80
export const FIT_WARN = '!'

export const HEADER_COPY = {
  title: '마이',
  offers: '제안함',
  settings: '설정',
  back: '뒤로',
  close: '닫기',
  save: '저장',
  saving: '저장 중',
} as const

export const FOLLOW_COPY = { following: '팔로잉', follow: '팔로우' } as const

export const OFFER_POSTING_COPY = '함께 보낸 공고'

export const MONTH_COPY = { prev: '이전 달', next: '다음 달' } as const

export const EDIT_PROFILE_TITLES = {
  basic: '기본 정보',
  intro: '소개',
  career: '경력',
  skills: '기술 스택',
} as const

export const EDIT_LOADING_ROWS = {
  count: 4,
  lead: { size: 48, radius: radius.pill },
  lines: [
    { width: '60%', height: 16 },
    { width: '40%', height: 12 },
  ],
} as const

export const AVATAR_UPLOAD_FAILED = { title: '사진을 올리지 못했어요', body: '잠시 뒤에 다시 골라 주세요.' } as const

export const NAME_MAX = 20
export const HEADLINE_MAX = 40
export const INTRO_MAX = 500
export const TENURE_MAX = 20
export const TENURE_MAX_LABEL = '20년차 이상'
export const EDIT_AVATAR_SIZE = 64

export const EDIT_BASIC_COPY = {
  photo: '프로필 사진 바꾸기',
  photoNote: '사진은 허브 프로필과\n이력서 템플릿에 함께 쓰여요.',
  name: '이름',
  headline: '헤드라인',
  job: '직군',
  years: '연차',
  status: '커리어 상태',
  offers: '제안 받기',
  offersSub: '허브에서 다른 사람이 제안을 보낼 수 있어요',
} as const

export const EDIT_INTRO_COPY = {
  label: '소개',
  placeholder: '어떤 일을 해 왔고, 요즘 무엇에 관심 있는지 적어 보세요.',
  polish: 'AI로 다듬기',
  note: '허브 프로필 맨 위에 보여요. 3~4문장이면 충분해요.',
} as const

export const CAREER_COPY = {
  missing: '회사, 직무, 기간을 채워 주세요',
  newCareer: '새 경력',
  drag: '끌어서 순서 바꾸기',
  up: '위로 옮기기',
  down: '아래로 옮기기',
  company: '회사',
  role: '직무',
  start: '시작',
  current: '재직 중',
  end: '종료 (2024.02)',
  description: '한 줄 설명',
  remove: '이 경력 삭제하기',
  add: '경력 추가',
} as const

export const SKILLS_COPY = { search: '기술 검색' } as const

export const SETTINGS_TITLE = '설정'
export const SETTINGS_GROUPS = {
  general: '일반',
  generalNote: '앱 화면과 Bot 답변 언어가 함께 바뀌어요.',
  notifications: '알림',
  hub: '허브 공개',
  etc: '기타',
} as const
export const SETTINGS_ROWS = {
  profilePublic: '프로필 공개',
  support: '고객센터',
  legal: '약관 및 정책',
  logout: '로그아웃',
  withdraw: '회원 탈퇴',
} as const
export const LOGOUT_CONFIRM = { title: '로그아웃할까요?', cancel: '취소', confirm: '로그아웃' } as const
export const WITHDRAW_CONFIRM = { title: '회원 탈퇴할까요?', cancel: '취소', confirm: '탈퇴' } as const
export const WITHDRAW_REAUTH = {
  title: '다시 로그인해 주세요',
  body: '탈퇴는 로그인한 지 10분 안에만 할 수 있어요. 다시 로그인한 뒤 탈퇴해 주세요.',
  action: '다시 로그인',
} as const
export const WITHDRAW_FAILED = { title: '탈퇴하지 못했어요', body: '잠시 후 다시 시도해 주세요.' } as const

export const COMPANY_REMOVE_CONFIRM = '해제하기'
export const COMPANY_STATE_LABEL = { EXPIRED: '만료', VERIFIED: '인증됨' } as const

export const OFFER_THREAD_COPY = {
  empty: '첫 메시지를 보내 대화를 시작해 보세요.',
  retry: '다시 보내기',
  placeholder: '메시지를 입력해 주세요',
  more: '더 보기',
  failMark: '!',
} as const
export const OFFER_THREAD_AVATAR = 36
export const OFFER_EMPTY_LIFT = 120
export const OFFER_EMPTY_PAD = 80
export const OFFER_SCROLL_PAD_BOTTOM = spacing[5]
export const OFFER_COMPOSER_HEIGHT = 52

export const OFFERS_COPY = {
  received: '받은 제안',
  sent: '제안함',
  receivedTab: '받은 제안',
  sentTab: '보낸 제안',
  emptyReceived: '아직 받은 제안이 없어요.',
  emptySent: '아직 보낸 제안이 없어요.',
  footReceived: '허브 프로필이 공개돼 있어야 제안을 받을 수 있어요.',
  footSent: '상대가 읽으면 ‘읽음’으로 바뀌고, 수락하면 대화를 시작할 수 있어요.',
  archivedTitle: '보관한 제안',
} as const

export const OFFER_SKELETON_ROWS = { lead: 48, title: 16, line: 14, titleWidth: '40%', lineWidth: '90%' } as const
export const OFFER_ROW_ESTIMATE = 84
export const OFFER_ARCHIVED_PREVIEW_ROWS = 3
export const OFFER_LIST_PREVIEW_ROWS = 5

export const OFFER_DETAIL_COPY = {
  more: '더 보기',
  hubProfile: '허브 프로필 보기',
  received: '받음',
  sent: '보냄',
  sendToBot: 'Bot한테 이 공고 보내기',
  declineTitle: '이 제안을 거절할까요?',
  cancel: '취소',
  acceptReply: '수락하고 답장하기',
} as const
export const OFFER_AVATAR = 56

export const OFFER_REPLY_COPY = {
  title: '어떻게 답장할까요?',
  description: '수락하면 내 연락처가 상대에게 보이고, 답장이 첫 메시지가 돼요.',
  sending: '보내는 중',
  send: '수락하고 보내기',
  field: '답장',
} as const
export const OFFER_REPLY_MAX = 500

export const ADD_EVENT_COPY = {
  title: '어떤 일정을 추가할까요?',
  date: '날짜',
  time: '시간',
  name: '일정 이름',
  failed: '일정을 추가하지 못했어요. 잠시 후 다시 해 주세요.',
} as const
export const EVENT_DEFAULT_HOUR = 9
export const DATE_FIELD_HEIGHT = 52
export const BLOCKED_AVATAR = 44
export const UNBLOCK_HEIGHT = 36
export const BLOCKED_ROW_HEIGHT = 72

export const MY_TABS: Option<MyTab>[] = [
  { key: 'profile', label: '프로필' },
  { key: 'docs', label: '서류' },
  { key: 'activity', label: '내 활동' },
]
export const MY_TAB_DEFAULT: MyTab = 'profile'
export const ACTIVITY_SUB_DEFAULT: ActivitySub = 'applications'
export const LEAD_FADE_DISTANCE = 48
export const LEAD_FADE_STEPS = 8
export const LEAD_HIDDEN_BELOW = 0.25
export const SCROLL_THROTTLE = 16

export const SETTINGS_PICK_COPY = { apply: '적용' } as const
export const SETTINGS_PICK_KEY = { locale: 'locale', career: 'careerStatusVisibility', contact: 'contactVisibility', tone: 'defaultTone' } as const

export const CAREER_SETTINGS_COPY = {
  title: '커리어 상태',
  hideCompany: '회사 숨기기',
  verifiedSub: '같은 회사 메일로 인증하거나 가입한 사람',
  unverifiedSub: '같은 회사 이메일로 가입한 사람',
} as const

export const PUSH_DOC_COPY = {
  hubBadge: '지원용 프로필',
  title: '지원용 프로필',
  share: '공유',
  more: '더 보기',
  editBasic: '기본 정보 편집',
  export: '내보내기',
  making: '만드는 중',
  intro: '소개',
  career: '경력',
  skills: '기술 스택',
  sendToBot: 'Bot한테 보내기',
  apply: '이 서류로 지원하기',
  applied: '지원 완료',
} as const
export const PUSH_DOC_AVATAR = 84

export const APPLICATION_COPY = {
  bookmark: '북마크',
  unbookmark: '북마크 해제',
  share: '공유',
  duties: '하는 일',
  requirements: '자격 요건',
  preferred: '우대 사항',
  conditions: '근무 조건',
  appliedDoc: '지원한 서류',
  career: '경력',
  newcomer: '신입',
} as const
export const APPLICATION_LOGO = 44
export const SOURCE_LINK_ICON = 14

export const DOC_VIEWER_COPY = {
  title: '서류 보기',
  share: '공유',
  more: '더 보기',
  empty: '미리보기는 곧 볼 수 있어요',
  sendToBot: 'Bot한테 보내기',
  toProfile: '지원용 프로필로 전환',
  present: '현재',
} as const
export const DOC_VIEWER_SKELETON_HEIGHT = 420

export const FOLLOWS_COPY = { following: '팔로잉', followers: '팔로워', search: '이름이나 직무로 찾기' } as const
export const FOLLOW_ROW_ESTIMATE = 72
export const POST_ROW_ESTIMATE = 92
export const SEARCH_FIELD_HEIGHT = 44
export const POSTS_DEFAULT_VIEW: PostsView = 'mine'
export const POSTS_DEFAULT_SORT: MyPostsSort = 'latest'
export const MY_POSTS_COPY = { more: '더 보기' } as const

export const MY_TEXT = {
  nim: ' 님',
  unitCount: '개',
  unitPeople: '명',
  unitScore: '점',
  year: '년',
  month: '월',
  day: '일',
  weekday: '요일',
  am: '오전',
  pm: '오후',
  today: '오늘',
  tomorrow: '내일',
  now: '현재',
  closed: '마감',
  newcomer: '신입',
  tenureSuffix: '년차',
  declineBody: '에게 이번 제안은 정중히 거절한다고 전해요.',
  replyPlaceholder: '에게 답장을 써 주세요.',
  accepted: '수락함',
  declined: '거절함',
  newOffer: '새 제안',
  read: '읽음',
  unread: '읽지 않음',
  deleteDocBody: ' 서류에서 지워요. 이 서류로 지원한 기록은 남아요.',
  blocked: ' 차단',
  careerDeleteBody: ' 경력을 프로필에서 지워요.',
  hideFrom: ' 사람에게 숨기기',
  tone: '말투 ',
  theme: ' 테마',
  unverified: '인증 전',
  expired: '만료',
  verifiedOn: ' 인증 · ',
  until: '까지',
  hideNoteUnverified: '회사 메일로 인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있어요.',
  hideNoteOn: '지금 다니는 회사 사람에게는 커리어 상태가 보이지 않아요.',
  previewSuffix: ' 서류 미리보기',
  skillAdd: ' 추가',
  mySkills: '내 기술 ',
  postingSent: ' 님이 공고를 보냈어요',
  calendarCount: ', 일정 ',
  receivedOffers: '받은 제안 ',
  fitScore: '적합도 ',
  blockConfirm: ' 님을 차단할까요?',
  seeAll: ' 전체 보기 ›',
  followerSee: '팔로워 ',
  see: ' 보기 ›',
  commentedSee: '댓글 단 글 ',
  pushSeeAll: '전체 ',
  pushSeeAllTail: ' 보기',
  sourceLink: '원문 보기 · ',
  sourceSite: ' 채용 사이트',
  whoProfile: ' 허브 프로필 보기',
  postingBubble: '함께 보낸 공고 ',
  particleEul: '을',
  particleReul: '를',
} as const

export const HUB_SECTION_ALIASES = {
  intro: ['소개', 'intro'],
  careers: ['경력', 'careers', 'career'],
  skills: ['기술', '기술 스택', 'skills', 'skill'],
  headline: ['한 줄', '헤드라인', 'headline'],
} as const
export const HUB_SECTION_ORDER = ['intro', 'careers', 'skills', 'headline'] as const
export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
export const NOT_SENT_STAGES = new Set<ApplicationStage>(['DISCOVERED', 'PREPARING', 'READY'])
export const HANGUL_START = 0xac00
export const HANGUL_LAST = 11171
export const HANGUL_FINALS = 28
export const FAILED_JOB = ['FAILED', 'DEAD']
export const SOURCE_FAILED = 'FAILED'
export const SKILL_SUGGESTION_LIMIT = 3
export const STEP_STAGES: readonly (readonly ApplicationStage[])[] = [[], ['SCREENING'], ['INTERVIEW'], ['OFFER', 'ACCEPTED', 'REJECTED', 'WITHDRAWN']]
export const AVATAR_TEXT_RATIO = 0.31
export const CLOCK_HALF_DAY = 12
export const DDAY_PREFIX = 'D-'
export const DDAY_TODAY = 'D-Day'
export const OFFER_BLOCKED_CODE = 'BLOCKED'
export const CAREER_DRAG_SCALE = 1.02
export const DOC_ROW_HIT = 44
export const DOC_RETRY_HEIGHT = 32
export const DOCS_EMPTY_INSET = 40
export const CAREER_FORM_GAP = spacing[4]
export const FIT_RINGS = {
  row: { size: 44, r: 18, stroke: 3.5, v: 'b2', fontSize: fontScale.b2.fontSize, lineHeight: 20 },
  card: { size: 64, r: 27, stroke: 7, v: 'h2', fontSize: 22, lineHeight: fontScale.h2.lineHeight },
} as const
export const LIST_SKELETON_LINES = [
  { width: '60%', height: 16 },
  { width: '40%', height: 12 },
] as const
export const LOGO_RADIUS: Record<number, number> = { 44: 14, 48: 15, 56: 16 }
export const MONTH_DAY_SIZE = 30
export const MONTH_SHEET_INSET = { ios: spacing[2], default: 0 }
export const MONTH_ROW_PAD = { ios: spacing[3], default: 0 }
export const MONTH_HEAD_PAD_RIGHT = { ios: spacing[1], default: 0 }
export const CAREER_FIELD_SURFACE = { ios: 'bg2', default: 'bg' } as const
export const PAPER_SHEET = palette.light
export const PAPER_HEAD_LINE = 20
export const PUSH_CARD_RADIUS = 24
export const RADIO_SIZE = 22
export const RENAME_CLEAR_SIZE = 24
export const RENAME_CLEAR_ICON = 18
export const RENAME_TITLE_LIFT = -4
export const RENAME_BOTTOM_EXTRA = 12
export const PAPER_PAGE_INSET = 6
export const PAPER_PAGE_GAP = 10
export const PAPER_PAD_X = 24
export const PAPER_PAD_Y = 30
export const PAPER_A4_RATIO = 1.414
export const PAPER_CAREER_BARS = [92, 70]
export const PAPER_PROJECT_BARS = [88, 76, 82, 60]
export const PAPER_PAGE_TOP = 4
export const PAPER_LINE = { name: 33, small: 19.5, intro: 21, title: 22, bullet: 20 }
export const PAPER_PAGE = { width: '100%', backgroundColor: PAPER_SHEET.paper, borderRadius: 3 } as const
export const TEXT_ACTION_HIT = 8
export const TEXT_ACTION_MIN_HEIGHT = 44
export const TEXT_ACTION_MIN_WIDTH = 56
export const THREAD_DAY_LABEL_LIFT = 2
export const UPLOAD_CANCEL_HIT = 44
export const UPLOAD_PROGRESS_HEIGHT = 6
export const OFFER_SKELETON_LINES = [
  { width: OFFER_SKELETON_ROWS.titleWidth, height: OFFER_SKELETON_ROWS.title },
  { width: OFFER_SKELETON_ROWS.lineWidth, height: OFFER_SKELETON_ROWS.line },
] as const
export const OFFER_SKELETON = { count: OFFER_LIST_PREVIEW_ROWS, lead: { size: OFFER_SKELETON_ROWS.lead, radius: radius.pill }, lines: OFFER_SKELETON_LINES }
export const ARCHIVED_OFFER_SKELETON = { ...OFFER_SKELETON, count: OFFER_ARCHIVED_PREVIEW_ROWS }
export const DOC_COUNTER_BOTTOM = 92
export const DOC_COUNTER_HEIGHT = 28

export const ACTIVITY_BOOKMARKS_LAYOUT = {
  logoSize: 56,
  pressableHitSlop: 20,
  bookmarkIconSize: 20,
  unbookmarkWidth: 20,
  unbookmarkHeight: 20,
}

export const ACTIVITY_POST_ROW_LAYOUT = { chatIconSize: 14 }

export const ACTIVITY_TAB_LAYOUT = { scrollViewScrollEventThrottle: 16 }

export const APPLIED_FIT_CARD_LAYOUT = { chevIconSize: 18, partGap: 10, partLabelWidth: 76, partValueWidth: 28 }

export const ARCHIVED_OFFERS_ROW_LAYOUT = { chevIconSize: 18 }

export const AVATAR_LAYOUT = { defaultSize: 48, initialLineHeight: 0.4 }

export const BUSINESS_INFO_LAYOUT = { businessGap: 2 }

export const CALENDAR_EVENT_ROW_LAYOUT = { barWidth: 4 }

export const CALENDAR_VIEW_LAYOUT = { downIconSize: 20, dayButtonMinHeight: 44, addHeight: 44, emptyPaddingVertical: 36 }

export const CAREER_CARD_LAYOUT = {
  dragHandleIconSize: 18,
  pressableHitSlop: 24,
  iconSize: 18,
  cardToggleMinHeight: 24,
  currentRowMinHeight: 48,
  deleteButtonHeight: 40,
}

export const CAREER_ITEM_LAYOUT = { markerWidth: 10, markerHeight: 10, railLineWidth: 2 }

export const COMPANY_BADGE_ROW_LAYOUT = { badgeRowMinHeight: 44 }

export const COMPANY_VERIFY_ROW_LAYOUT = { chevIconSize: 18, rowMinHeight: 44, pressedOpacity: 0.7 }

export const DOC_ROW_LAYOUT = { sortIconSize: 22, moreIconSize: 20 }

export const DOCS_EMPTY_LAYOUT = { actionsMarginTop: 18 }

export const DOCS_SHELL_LAYOUT = { scrollViewScrollEventThrottle: 16 }

export const DOCS_TAB_LAYOUT = { legendListEstimatedItemSize: 64, legendListScrollEventThrottle: 16, loadingMarginTop: 60 }

export const EDIT_BASIC_LAYOUT = {
  editIconSize: 13,
  photoBadgeRight: -4,
  photoBadgeBottom: -4,
  photoBadgeWidth: 28,
  photoBadgeHeight: 28,
  photoBadgeBorderRadius: 14,
  photoBadgeBorderWidth: 2,
  headlineInputPaddingRight: 44,
  offerRowMinHeight: 56,
}

export const EDIT_INPUT_LAYOUT = { inputMinHeightMultiline: 72, inputMinHeight: 48, inputBorderWidthInvalid: 1.5 }

export const EDIT_INTRO_LAYOUT = { introInputMinHeight: 200, introInputLineHeight: 25 }

export const EDIT_SKILLS_LAYOUT = {
  plusIconSize: 16,
  hitsMarginTop: -6,
  hitGap: 10,
  hitHeight: 44,
  hitPaddingHorizontal: 14,
  skillsTitleMarginTop: 6,
}

export const FIT_BAR_LAYOUT = { trackHeight: 8, trackBorderRadius: 4, fillBorderRadius: 4 }

export const FIT_RING_LAYOUT = { circleStrokeDasharray: 10 }

export const FOLLOW_SEARCH_FIELD_LAYOUT = { searchIconSize: 18 }

export const LIST_SKELETON_LAYOUT = { defaultCount: 5, skeletonRowsLeadSize: 48 }

export const LOGO_LAYOUT = { defaultSize: 48, textV: 56 }

export const MONTH_GRID_LAYOUT = {
  maxDots: 3,
  cellWidth: 100,
  cellWidth2: 7,
  cellHeight: 42,
  dateFontSize: 14,
  dotsHeight: 5,
  dotWidth: 5,
  dotHeight: 5,
}

export const MY_POST_ROW_LAYOUT = { chatIconSize: 14 }

export const NEXT_EVENT_CARD_LAYOUT = { calendarWidth: 40, calendarHeight: 40, calendarDayLineHeight: 17 }

export const OFFER_POSTING_CARD_LAYOUT = { chevIconSize: 18 }

export const OFFER_ROW_LAYOUT = { wordClampTextLines: 2, dotWidth: 8, dotHeight: 8 }

export const PAPER_BARS_LAYOUT = { barHeight: 6, barBorderRadius: 3, barOpacity: 0.55 }

export const PERSON_ROW_LAYOUT = { pressableHitSlop: 5, followHeight: 34, followLabelFontSize: 14 }

export const PICK_ROW_LAYOUT = { chevIconSize: 18 }

export const POSTING_SECTION_LAYOUT = { bulletWidth: 4, bulletHeight: 4, bulletMarginTop: 10 }

export const PROFILE_SECTION_LAYOUT = { editIconSize: 18, editWidth: 44, editHeight: 44, editMargin: -6 }

export const PROFILE_TAB_LAYOUT = { avatarSize: 84 }

export const PUSH_CARD_LAYOUT = { titleLineHeight: 27, titleLetterSpacing: -0.6 }

export const PUSH_DOC_CAREER_LAYOUT = { dotWidth: 10, dotHeight: 10, railLineWidth: 2 }

export const PUSH_DOC_LINE_LAYOUT = { headGap: 6 }

export const PUSH_DOC_SECTION_LAYOUT = { editIconSize: 18, editWidth: 44, editHeight: 44, editMargin: -6 }

export const PUSH_DOCS_PREVIEW_LAYOUT = { pressableHitSlop: 10, scrollMarginTop: 10 }

export const RADIO_ROW_LAYOUT = { radioBorderWidth: 2, radioOnBorderWidth: 7 }

export const RENAME_SHEET_LAYOUT = { sheetLayoutActionGap: 10, titleRowMinHeight: 52, bodyGap: 6, countPaddingTop: 2 }

export const RESUME_PAPER_LAYOUT = {
  nameFontSize: 22,
  introFontSize: 14.5,
  careerNextMarginTop: 2,
  careerTitleFontSize: 14.5,
  careerPeriodFontSize: 14.5,
  careerBodyFontSize: 13.5,
}

export const ROW_LAYOUT = { rowGap: 14, rowPaddingVertical: 14 }

export const SECTION_HEAD_LAYOUT = { pressableHitSlop: 10 }

export const SELECT_FIELD_LAYOUT = { downIconSize: 16, selectBoxMinHeight: 56 }

export const SETTINGS_PROFILE_ROW_LAYOUT = { chevIconSize: 18, profileMinHeight: 76 }

export const SETTINGS_SHELL_LAYOUT = { contentPaddingBottom: 48, contentGap: 22 }

export const STAGE_STEPS_LAYOUT = {
  trackHeight: 12,
  lineInHeight: 2,
  lineOutHeight: 2,
  haloWidth: 20,
  haloHeight: 20,
  nodeWidth: 12,
  nodeHeight: 12,
}

export const THREAD_BUBBLE_LAYOUT = {
  chevIconSize: 16,
  fadedOpacity: 0.55,
  postingGap: 10,
  postingMarginTop: 10,
  postingPaddingHorizontal: 14,
}

export const THREAD_FAILED_LAYOUT = { pressableHitSlop: 10, retryIconSize: 16 }

export const UPLOAD_ROW_LAYOUT = { xIconSize: 18 }

export const FIT_SCALE = 10

export const DATE_PART_WIDTH = 2

export const MONTHS_PER_YEAR = 12

export const ACTION_ICON = { back: 'back', next: 'chev', offers: 'inbox', settings: 'gear', close: 'x' } as const

export const MY_POSTS_BOX = { mine: 'mine', commented: 'commented' } as const
