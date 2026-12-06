import { localized, plural } from '@/shared/i18n'
import { MONTH_NAMES } from '@/shared/utils/constants'
import { withObjectParticle } from '@/shared/utils/korean'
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

export { CAREER_STATUSES, CAREER_STATUSES_SHORT, EMPLOYMENT_TYPES, JOB_CATEGORIES, POST_CATEGORIES } from '@/shared/i18n'
export const ACTIVITY_LIST_PAD = 40
export const THEME_CHOICES: readonly Option<ThemeChoice>[] = [
  { key: 'light', label: localized({ ko: '라이트', en: 'Light' }) },
  { key: 'dark', label: localized({ ko: '다크', en: 'Dark' }) },
  { key: 'system', label: localized({ ko: '시스템', en: 'System' }) },
]
export const SHEET_SWAP_MS = 400
export const UNDO_MS = TOAST_MS.action
export const DELETE_FLOW_KEY = 'my.delete-with-undo'
export const PUSH_CARD_WIDTH = 242
export const NEXT_EVENT_DAYS = 90
export const FOLLOW_PREVIEW = 5
export const POST_PREVIEW = 4

export const AVATAR_TEXT: Record<number, number> = { 36: 13, 44: 14, 48: 15, 56: 18, 64: 20, 84: 26 }

export const WEEKDAYS = localized({ ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] })

export const EVENT_TYPES: Option<CalendarEventType>[] = [
  { key: 'INTERVIEW', label: localized({ ko: '면접', en: 'Interview' }) },
  { key: 'DEADLINE', label: localized({ ko: '마감', en: 'Deadline' }) },
  { key: 'FOLLOW_UP', label: localized({ ko: '후속 연락', en: 'Follow-up' }) },
  { key: 'COFFEE_CHAT', label: localized({ ko: '커피챗', en: 'Coffee chat' }) },
  { key: 'CUSTOM', label: localized({ ko: '직접 추가', en: 'Custom' }) },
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
  { key: 'as_is', label: localized({ ko: '그대로', en: 'As is' }) },
  { key: 'professional', label: localized({ ko: '전문적인', en: 'Professional' }) },
  { key: 'confident', label: localized({ ko: '자신감 있는', en: 'Confident' }) },
  { key: 'concise', label: localized({ ko: '간결한', en: 'Concise' }) },
  { key: 'technical', label: localized({ ko: '기술 중심', en: 'Technical' }) },
  { key: 'friendly', label: localized({ ko: '친근한', en: 'Friendly' }) },
]
const CONTACT: Option<Settings['contactVisibility']>[] = [
  { key: 'accepted', label: localized({ ko: '제안 수락한 사람만', en: 'Only people whose offers I accepted' }) },
  { key: 'everyone', label: localized({ ko: '모두에게', en: 'Everyone' }) },
]
export const VISIBILITY: VisibilityOption[] = [
  { key: 'everyone', label: localized({ ko: '모두에게', en: 'Everyone' }), sub: () => localized({ ko: 'Push를 쓰는 모든 사람', en: 'Everyone on Push' }) },
  { key: 'followers', label: localized({ ko: '팔로워에게만', en: 'Followers only' }), sub: (n) => localized({ ko: `나를 팔로우한 사람 ${n}명`, en: `${n} people follow me` }) },
  { key: 'private', label: localized({ ko: '나만 보기', en: 'Only me' }), sub: () => localized({ ko: '허브 목록과 필터에서도 빠져요', en: 'You’re also hidden from hub lists and filters' }) },
]
export const LANGS: Option<Settings['locale']>[] = [
  { key: 'ko', label: '한국어' },
  { key: 'en', label: 'English' },
]
export const SETTINGS_PICKS = {
  locale: { title: localized({ ko: '언어', en: 'Language' }), items: LANGS },
  theme: { title: localized({ ko: '테마', en: 'Theme' }), items: THEME_CHOICES },
  career: { title: localized({ ko: '커리어 상태', en: 'Career status' }), items: VISIBILITY },
  contact: { title: localized({ ko: '누구에게 연락처를 보여 줄까요?', en: 'Who can see your contact info?' }), items: CONTACT },
  tone: { title: localized({ ko: 'Bot이 어떤 말투로 쓸까요?', en: 'What tone should Bots write in?' }), items: TONES },
} as const satisfies Record<string, SettingsPickGroup>
export const NOTIFY_SUB: Partial<Record<keyof Settings, string>> = {
  notifyDeadline: localized({ ko: '북마크한 공고 마감 3일 전', en: '3 days before a bookmarked posting closes' }),
  notifyAiDone: localized({ ko: '앱을 닫아도 끝나면 알려 드려요', en: 'We’ll let you know when it’s done, even if the app is closed' }),
}
export const LOGIN_LABEL: Record<string, string> = {
  google: localized({ ko: 'Google 계정으로 로그인', en: 'Signed in with Google' }),
  apple: localized({ ko: 'Apple 계정으로 로그인', en: 'Signed in with Apple' }),
  github: localized({ ko: 'GitHub 계정으로 로그인', en: 'Signed in with GitHub' }),
  phone: localized({ ko: '전화번호로 로그인', en: 'Signed in with phone number' }),
  email: localized({ ko: '이메일로 로그인', en: 'Signed in with email' }),
}

export const INGEST_TEXT = { reading: localized({ ko: '읽는 중', en: 'Reading' }), failed: localized({ ko: '읽지 못했어요', en: 'Couldn’t read' }) } as const

export const PROFILE_NAME_TOP = 6
export const PROFILE_ACTIONS_TOP = 10

export const SUPPORT_MAIL = `mailto:${LEGAL_OPERATOR.contactEmail}`
export const BUSINESS_TITLE = localized({ ko: '사업자 정보', en: 'Business info' })
export const BUSINESS_LINES = businessLines(LEGAL_OPERATOR)

export const COMPANY_TITLE = localized({ ko: '회사 인증', en: 'Company verification' })
export const COMPANY_HEADING = localized({ ko: '지금 다니는 회사의 메일로 인증해 주세요', en: 'Verify with your current work email' })
export const COMPANY_BODY = localized({ ko: '인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있고, 프로필에 재직 인증 배지가 붙어요. 회사 메일 주소는 다른 사람에게 보이지 않아요.', en: 'Once verified, you can hide from coworkers more accurately, and your profile gets a verified employee badge. Others can’t see your work email.' })
export const COMPANY_EMAIL = localized({ ko: '회사 메일', en: 'Work email' })
export const COMPANY_EMAIL_PLACEHOLDER = 'name@company.com'
export const COMPANY_DONE = localized({ ko: '회사 인증을 마쳤어요', en: 'Company verified' })
export const COMPANY_REMOVE = localized({ ko: '인증 해제하기', en: 'Remove verification' })
export const COMPANY_REMOVE_TITLE = localized({ ko: '회사 인증을 해제할까요?', en: 'Remove company verification?' })
export const COMPANY_REMOVE_BODY = localized({ ko: '재직 인증 배지가 사라지고, 회사 숨기기는 가입한 메일로만 판단해요.', en: 'Your verified employee badge will disappear, and company hiding will only use the email you signed up with.' })
export const COMPANY_REMOVED = localized({ ko: '회사 인증을 해제했어요', en: 'Company verification removed' })
export const COMPANY_EXPIRED_NOTE = localized({ ko: '인증한 지 1년이 지나서 만료됐어요. 회사 메일로 다시 인증해 주세요.', en: 'Your verification expired after 1 year. Please verify again with your work email.' })
export const COMPANY_BADGE = localized({ ko: '프로필에 배지 보이기', en: 'Show badge on profile' })
export const COMPANY_BADGE_FAILED = localized({ ko: '배지 설정을 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.', en: 'Couldn’t change badge settings. Please try again in a moment.' })
export const COMPANY_NO_BADGE_NOTE = localized({ ko: '이 회사는 아직 Push에 없어서 배지는 붙지 않아요. 회사 숨기기에는 바로 쓰여요.', en: 'This company isn’t on Push yet, so no badge will show. It still works for company hiding right away.' })
export const COMPANY_FREE_MAIL = localized({ ko: '회사 메일로만 인증할 수 있어요.', en: 'You can only verify with a work email.' })
export const COMPANY_EMAIL_IN_USE = localized({ ko: '다른 계정에서 이미 인증한 메일이에요.', en: 'This email is already verified on another account.' })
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
export const COPY_SUFFIX = localized({ ko: ' 사본', en: ' copy' })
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

export const ALERT_RETRY_BODY = localized({ ko: '잠시 뒤에 다시 해 주세요.', en: 'Please try again in a moment.' })
export const ALERT_RETRY_TRY_BODY = localized({ ko: '잠시 뒤에 다시 시도해 주세요.', en: 'Please try again in a moment.' })
export const CONVERT_FAILED = localized({ ko: '지원용 프로필을 만들지 못했어요', en: 'Couldn’t create the application profile' })
export const SET_BASE_FAILED = localized({ ko: '기본 프로필로 바꾸지 못했어요', en: 'Couldn’t switch to the default profile' })
export const SETTINGS_FAILED = localized({ ko: '설정을 바꾸지 못했어요', en: 'Couldn’t change settings' })
export const UPDATE_FAILED = localized({ ko: '바꾸지 못했어요', en: 'Couldn’t change it' })
export const MEMORY_UPDATE_FAILED = localized({ ko: '기억을 고치지 못했어요', en: 'Couldn’t edit memory' })
export const MEMORY_REMOVE_FAILED = localized({ ko: '기억을 지우지 못했어요', en: 'Couldn’t delete memory' })
export const LINK_ADD_FAILED = localized({ ko: '추가하지 못했어요', en: 'Couldn’t add it' })
export const LINK_ADD_FAILED_BODY = localized({ ko: '링크 주소를 확인해 주세요.', en: 'Please check the link URL.' })
export const SAVE_FAILED = localized({ ko: '저장하지 못했어요', en: 'Couldn’t save' })
export const SAVE_FAILED_BODY = localized({ ko: '잠시 뒤에 다시 저장해 주세요.', en: 'Please save again in a moment.' })
export const ACCEPT_FAILED = localized({ ko: '수락하지 못했어요', en: 'Couldn’t accept' })
export const DECLINE_FAILED = localized({ ko: '거절하지 못했어요', en: 'Couldn’t decline' })
export const UPLOAD_FAILED = localized({ ko: '파일을 올리지 못했어요', en: 'Couldn’t upload the file' })
export const UPLOAD_FAILED_BODY = localized({ ko: '네트워크를 확인하고 다시 올려 주세요.', en: 'Check your network and upload it again.' })

export const SKILL_ORDER_HINT = localized({ ko: '길게 누르면 앞으로 옮겨요. 앞의 5개가 허브 목록에 보여요.', en: 'Press and hold to move to the front. The first 5 show in hub lists.' })
export const PROFILE_COUNT_LABELS = { following: localized({ ko: '팔로잉', en: 'Following' }), followers: localized({ ko: '팔로워', en: 'Followers' }), posts: localized({ ko: '게시글', en: 'Posts' }) } as const

export const DELETE_DOC_COPY = {
  title: localized({ ko: '이 서류를 삭제할까요?', en: 'Delete this document?' }),
  confirm: localized({ ko: '삭제', en: 'Delete' }),
  cancel: localized({ ko: '취소', en: 'Cancel' }),
  toast: localized({ ko: '서류를 삭제했어요', en: 'Document deleted' }),
  undo: localized({ ko: '되돌리기', en: 'Undo' }),
  failed: localized({ ko: '서류를 삭제하지 못했어요', en: 'Couldn’t delete the document' }),
} as const
export const DELETE_REFERENCED = localized({ ko: '경력 기록에서 쓰고 있어 지울 수 없어요', en: 'It’s used in your career history, so it can’t be deleted' })
export const RESTORE_FAILED = localized({ ko: '되돌리지 못했어요', en: 'Couldn’t undo' })
export const DELETE_FAILED_BODY = localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' })

export const careerDeleteCopy = {
  title: localized({ ko: '이 경력을 삭제할까요?', en: 'Delete this experience?' }),
  confirm: localized({ ko: '삭제', en: 'Delete' }),
  toast: localized({ ko: '경력을 삭제했어요', en: 'Experience deleted' }),
  undo: localized({ ko: '되돌리기', en: 'Undo' }),
} as const
export const CAREER_DELETE_FALLBACK = localized({ ko: '이', en: 'This' })

export const SIZE_LIMIT = {
  title: localized({ ko: `${MAX_BYTES / MB}MB까지 올릴 수 있어요`, en: `Files up to ${MAX_BYTES / MB}MB can be uploaded` }),
  body: localized({ ko: '크기를 줄여서 다시 올려 주세요.', en: 'Make it smaller and upload it again.' }),
} as const

export const DOC_TO_PROFILE_COPY = {
  action: localized({ ko: '만들기', en: 'Create' }),
  title: localized({ ko: '지원용 프로필로 만들까요?', en: 'Create an application profile?' }),
  body: localized({ ko: '이 이력서로 지원용 프로필을 새로 만들어요. 내 프로필(기본)은 바뀌지 않아요.', en: 'We’ll make a new application profile from this résumé. Your profile (default) won’t change.' }),
} as const

export const SET_BASE_COPY = {
  action: localized({ ko: '기본 프로필로 설정', en: 'Set as default profile' }),
  close: localized({ ko: '닫기', en: 'Close' }),
  confirm: localized({ ko: '적용', en: 'Apply' }),
  body: localized({ ko: '허브에 보이는 내 프로필(기본)이 이 지원용 프로필의 내용으로 바뀌어요.', en: 'Your profile (default) shown on the hub will be replaced with this application profile.' }),
} as const

export const EMPTY_CTA = {
  applications: { title: localized({ ko: '아직 지원한 공고가 없어요.', en: 'No applications yet.' }), action: localized({ ko: '채용공고 보기', en: 'View jobs' }), href: ROUTES.jobs },
  bookmarks: { title: localized({ ko: '북마크한 공고가 없어요.', en: 'No bookmarked postings.' }), action: localized({ ko: '채용공고 보기', en: 'View jobs' }), href: ROUTES.jobs },
  follows: { title: localized({ ko: '아직 팔로우한 사람이 없어요.', en: 'You aren’t following anyone yet.' }), action: localized({ ko: '허브 둘러보기', en: 'Browse the hub' }), href: ROUTES.hub },
  posts: { title: localized({ ko: '아직 쓴 글이 없어요.', en: 'No posts yet.' }), action: localized({ ko: '글쓰기', en: 'Write' }), href: ROUTES.compose },
  saved: { title: localized({ ko: '아직 저장한 글이 없어요.', en: 'No saved posts yet.' }), action: localized({ ko: '소셜 둘러보기', en: 'Browse Social' }), href: ROUTES.social },
} as const satisfies Record<ActivityList, ActivityEmptyCopy>

export const STAGE_LABELS = [localized({ ko: '지원', en: 'Applied' }), localized({ ko: '서류 통과', en: 'Passed screening' }), localized({ ko: '면접', en: 'Interview' }), localized({ ko: '결과', en: 'Result' })] as const

export const STAGE_FLOW: Record<string, StageFlowStep> = {
  SCREENING: { step: 1, headline: localized({ ko: '서류 통과', en: 'Passed screening' }) },
  INTERVIEW: { step: 2, headline: localized({ ko: '면접 진행 중', en: 'Interviewing' }) },
  OFFER: { step: 3, headline: localized({ ko: '합격', en: 'Offer' }) },
  ACCEPTED: { step: 3, headline: localized({ ko: '합격', en: 'Offer' }) },
  REJECTED: { step: 3, headline: localized({ ko: '불합격', en: 'Not selected' }) },
  WITHDRAWN: { step: 3, headline: localized({ ko: '불합격', en: 'Not selected' }) },
}
export const STAGE_FLOW_START = { step: 0, headline: localized({ ko: '지원함', en: 'Applied' }) } as const

export const INTERVIEW_PREP = localized({ ko: 'Bot으로 면접 준비', en: 'Prep interview with Bot' })
export const APPLICATION_LOAD_FAILED = localized({ ko: '지원 내역을 불러오지 못했어요', en: 'Couldn’t load applications' })
export const LOAD_FAILED = localized({ ko: '불러오지 못했어요', en: 'Couldn’t load' })
export const CALENDAR_ADD = localized({ ko: '일정 추가하기', en: 'Add event' })
export const OFFER_DECLINE = localized({ ko: '거절', en: 'Decline' })
export const OFFER_FAIL = localized({ ko: '잠시 뒤에 다시 보내 주세요.', en: 'Please send it again in a moment.' })
export const OFFER_FAIL_TITLE = localized({ ko: '메시지를 보내지 못했어요', en: 'Couldn’t send the message' })
export const OFFER_FAIL_LINE = `${OFFER_FAIL_TITLE}. ${OFFER_FAIL}`
export const OFFER_BLOCKED_TITLE = localized({ ko: '메시지를 보낼 수 없어요', en: 'Can’t send messages' })
export const OFFER_BLOCKED_COMPOSER = localized({ ko: '이 대화에는 더 이상 메시지를 보낼 수 없어요.', en: 'You can’t send more messages in this chat.' })
export const OFFER_ARCHIVED_NOTE = localized({ ko: '보관한 제안은 받은 제안 목록과 알림에서 빠져요. 열어서 보관을 풀 수 있어요.', en: 'Archived offers are removed from your offers list and notifications. Open one to unarchive it.' })
export const OFFER_ARCHIVED_ROW = localized({ ko: '보관한 제안', en: 'Archived offers' })
export const OFFER_ARCHIVED_BADGE = localized({ ko: '보관함', en: 'Archive' })
const OFFER_COPY = localized({
  ko: OFFER_MENU_COPY,
  en: {
    profile: 'View hub profile',
    archive: 'Archive offer',
    unarchive: 'Unarchive',
    report: 'Report',
    block: 'Block',
    archived: 'Offer archived',
    undo: 'Undo',
    reported: 'Report received',
    failed: 'Please try again in a moment.',
  },
})
export const OFFER_FAILED = OFFER_COPY.failed
export const OFFER_UNDO = OFFER_COPY.undo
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
export const OFFER_EMPTY_ACTION = localized({ ko: '허브 프로필 다듬기', en: 'Polish hub profile' })
export const RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const PUSH_DOCS_TITLE = localized({ ko: 'Push 프로필', en: 'Push profile' })
export const UPLOADS_TITLE = localized({ ko: '올린 파일', en: 'Uploaded file' })

export const NOTIFICATION_ROWS: Option<NotifyKey>[] = [
  { key: 'notifyDeadline', label: localized({ ko: '마감 임박 공고', en: 'Closing soon' }) },
  { key: 'notifyOffer', label: localized({ ko: '제안 받음', en: 'Offers received' }) },
  { key: 'notifyComment', label: localized({ ko: '댓글과 답글', en: 'Comments and replies' }) },
  { key: 'notifyAiDone', label: localized({ ko: 'Bot 작업 완료', en: 'Bot task done' }) },
  { key: 'notifyApplicationStage', label: localized({ ko: '지원 상태 변경', en: 'Application status changes' }) },
]

export const RESTORE_PURCHASES_LABEL = localized({ ko: '구매 복원', en: 'Restore purchases' })
export const AGENT_TITLE = 'Bot'
export const AGENT_NOTE = localized({ ko: '마이 › 서류와 북마크 공고를 Bot이 읽어서 이력서를 고쳐요. 끄면 매번 직접 첨부해야 해요.', en: 'Bots read My › Documents and bookmarked postings to edit your résumé. If off, you’ll need to attach them each time.' })
export const READ_FILES_ROW: Option<keyof Pick<Settings, 'allowAiReadMyFiles'>> = { key: 'allowAiReadMyFiles', label: localized({ ko: '내 자료 읽기 허용', en: 'Allow reading my files' }) }
export const REFERENCE_LABEL = localized({ ko: '참고 데이터 제공', en: 'Share reference data' })
export const REFERENCE_SUB = localized({ ko: 'Bot을 쓰려면 켜 두어야 해요', en: 'Keep this on to use Bots' })
export const HIDE_COMPANY_FALLBACK = localized({ ko: '지금 다니는 회사', en: 'Current company' })
export const WITHDRAW_BODY = localized({ ko: '30일 안에 다시 로그인하면 복구돼요. 구독은 스토어에서 따로 해지해 주세요.', en: 'Sign in again within 30 days to restore your account. Cancel subscriptions separately in the store.' })
export const PREVIEW_HEADINGS = [localized({ ko: '경력', en: 'Experience' }), localized({ ko: '프로젝트', en: 'Projects' }), localized({ ko: '기술 스택', en: 'Tech stack' })] as const

export const CAREER_ROW_LABEL: Record<Settings['careerStatusVisibility'], string> = {
  everyone: localized({ ko: '커리어 상태 모두 공개', en: 'Career status: everyone' }),
  followers: localized({ ko: '커리어 상태 팔로워에게만 공개', en: 'Career status: followers only' }),
  private: localized({ ko: '커리어 상태 나만 보기', en: 'Career status: only me' }),
}
export const CONTACT_ROW_LABEL = { everyone: localized({ ko: '연락처는 모두에게', en: 'Contact info: everyone' }), accepted: localized({ ko: '연락처는 제안 수락한 사람만', en: 'Contact info: accepted offers only' }) } as const

export const APPLIED_FIT_LABEL = localized({ ko: '적합도 자세히 보기 · Bot으로 이동', en: 'Fit details · Go to Bot' })
export const APPLIED_FIT_TITLE = localized({ ko: '내 적합도', en: 'My fit' })
export const FIT_PARTS: readonly (readonly [FitPartKey, string])[] = [
  ['techStack', localized({ ko: '기술 스택', en: 'Tech stack' })],
  ['experienceLink', localized({ ko: '경험 연관성', en: 'Experience relevance' })],
  ['keyword', localized({ ko: '키워드', en: 'Keywords' })],
]
export const FIT_OPEN_PLANS = ['PRO', 'ULTRA'] as const
export const FIT_LOW = 5

export const BLOCKED_COPY = {
  title: localized({ ko: '차단한 사람', en: 'Blocked people' }),
  intro: localized({ ko: '차단한 사람은 나에게 제안이나 메시지를 보낼 수 없어요.', en: 'People you block can’t send you offers or messages.' }),
  note: localized({ ko: '차단을 풀면 이 사람이 보낸 지난 제안이 받은 제안 목록에 다시 보여요. 차단하거나 풀어도 상대에게는 알리지 않아요.', en: 'If you unblock someone, their past offers show up in your offers list again. They aren’t notified when you block or unblock them.' }),
  empty: localized({ ko: '차단한 사람이 없어요.', en: 'You haven’t blocked anyone.' }),
  unblock: localized({ ko: '차단 해제', en: 'Unblock' }),
} as const


export const DOC_RENAME_COPY = {
  title: localized({ ko: '서류 이름 바꾸기', en: 'Rename document' }),
  fileTitle: localized({ ko: '서류 이름 바꾸기', en: 'Rename document' }),
  description: localized({ ko: '서류 목록과 지원할 때 이 이름으로 보여요.', en: 'This name shows in your documents list and when you apply.' }),
  field: localized({ ko: '서류 이름', en: 'Document name' }),
  placeholder: localized({ ko: '서류 이름을 입력하세요', en: 'Enter a document name' }),
  clear: localized({ ko: '모두 지우기', en: 'Clear all' }),
  save: localized({ ko: '적용', en: 'Apply' }),
  failed: localized({ ko: '서류 이름을 바꾸지 못했어요', en: 'Couldn’t rename the document' }),
} as const

export const DOC_COPY_COPY = { done: localized({ ko: '서류를 복제했어요', en: 'Document duplicated' }), failed: localized({ ko: '서류를 복제하지 못했어요', en: 'Couldn’t duplicate the document' }) } as const

export const BLOCK_CONFIRM = { body: localized({ ko: '제안과 메시지를 더 받지 않아요. 상대에게는 알리지 않아요.', en: 'You won’t get offers or messages from them. They won’t be notified.' }), confirm: localized({ ko: '차단', en: 'Block' }) } as const

export const OFFER_ACTIONS = {
  profile: { label: OFFER_COPY.profile, systemImage: 'person', icon: 'user' },
  archive: { label: OFFER_COPY.archive, systemImage: 'archivebox', icon: 'archive' },
  unarchive: { label: OFFER_COPY.unarchive, systemImage: 'tray.and.arrow.up', icon: 'archive' },
  report: { label: OFFER_COPY.report, systemImage: 'flag', icon: 'flag' },
  block: { label: OFFER_COPY.block, systemImage: 'nosign', icon: 'block', destructive: true },
} as const

export const POSTS_VIEWS: KeyedMenuItem<PostsView>[] = [
  { key: 'mine', label: localized({ ko: '내가 쓴 글', en: 'My posts' }), systemImage: 'square.and.pencil', icon: 'edit' },
  { key: 'commented', label: localized({ ko: '댓글 단 글', en: 'Commented' }), systemImage: 'bubble.left', icon: 'chat' },
  { key: 'saved', label: localized({ ko: '저장한 글', en: 'Saved posts' }), systemImage: 'bookmark', icon: 'bookmark' },
]

export const POSTS_SORTS: KeyedMenuItem<MyPostsSort>[] = [
  { key: 'latest', label: localized({ ko: '최신순', en: 'Latest' }), systemImage: 'clock', icon: 'clock' },
  { key: 'views', label: localized({ ko: '조회 많은 순', en: 'Most viewed' }), systemImage: 'eye', icon: 'eye-2' },
  { key: 'comments', label: localized({ ko: '댓글 많은 순', en: 'Most comments' }), systemImage: 'bubble.left', icon: 'chat' },
]

export const POSTS_MENU_TITLES = { view: localized({ ko: '보기', en: 'View' }), sort: localized({ ko: '정렬', en: 'Sort' }) } as const

export const PUSH_DOC_ITEMS: Record<PushDocAction, MenuItem> = {
  posting: { label: localized({ ko: '공고 보기', en: 'View posting' }), systemImage: 'doc.text.magnifyingglass', icon: 'ext' },
  rename: { label: localized({ ko: '이름 바꾸기', en: 'Rename' }), systemImage: 'pencil.line', icon: 'edit' },
  duplicate: { label: localized({ ko: '복제하기', en: 'Duplicate' }), systemImage: 'doc.on.doc', icon: 'copy' },
  delete: { label: localized({ ko: '삭제하기', en: 'Delete' }), systemImage: 'trash', icon: 'delete', destructive: true },
}

export const PUSH_DOC_GROUPS: PushDocGroup[] = [
  { key: 'doc', actions: ['posting', 'rename', 'duplicate'] },
  { key: 'danger', actions: ['delete'] },
]

export const PUSH_DOC_POSTING_ONLY: readonly PushDocAction[] = ['posting', 'duplicate']

export const FILE_MENU_COPY = { rename: localized({ ko: '이름 변경', en: 'Rename' }), remove: localized({ ko: '서류 삭제하기', en: 'Delete document' }) } as const

export const IMPORT_MENU_COPY = { title: localized({ ko: '서류 가져오기', en: 'Import document' }), file: localized({ ko: '파일에서 고르기', en: 'Choose from files' }), bot: localized({ ko: 'Bot 채팅에서 새로 만들기', en: 'Create in Bot chat' }) } as const

export const ACTIVITY_SUBS: Option<ActivitySub>[] = [
  { key: 'applications', label: localized({ ko: '지원활동', en: 'Applications' }) },
  { key: 'calendar', label: localized({ ko: '캘린더', en: 'Calendar' }) },
  { key: 'bookmarks', label: localized({ ko: '북마크', en: 'Bookmarks' }) },
  { key: 'follows', label: localized({ ko: '팔로우', en: 'Follow' }) },
  { key: 'posts', label: localized({ ko: '게시글', en: 'Posts' }) },
]

export const ACTIVITY_COPY = {
  applied: localized({ ko: '지원한 공고', en: 'Applied postings' }),
  following: localized({ ko: '팔로잉', en: 'Following' }),
  mine: localized({ ko: '내가 쓴 글', en: 'My posts' }),
  bookmarks: localized({ ko: '북마크한 공고', en: 'Bookmarked postings' }),
  unbookmark: localized({ ko: '북마크 해제', en: 'Remove bookmark' }),
  comments: localized({ ko: '댓글', en: 'Comments' }),
  views: localized({ ko: '조회', en: 'Views' }),
} as const

export const DOCS_TAB_COPY = {
  emptyTitle: localized({ ko: '아직 Push 프로필이 없어요', en: 'No Push profile yet' }),
  emptyBody: localized({ ko: 'Bot 채팅에서 지원할 공고에 맞춘\nPush 프로필을 만들어 보세요.', en: 'Create a Push profile in Bot chat\ntailored to the posting you’re applying to.' }),
  fromChat: localized({ ko: 'Bot 채팅에서 만들기', en: 'Create in Bot chat' }),
  upload: localized({ ko: '가진 이력서 올리기', en: 'Upload my résumé' }),
  register: localized({ ko: '파일 등록', en: 'Add file' }),
  uploading: localized({ ko: '올리는 중', en: 'Uploading' }),
  cancel: localized({ ko: '취소', en: 'Cancel' }),
  more: localized({ ko: '더 보기', en: 'More' }),
} as const

export const DOCS_PUSH_PREVIEW = 3
export const UPLOADS_TITLE_TOP = 32
export const BYTES_PER_MB_DISPLAY = 1_000_000
export const PERCENT = 100

export const PROFILE_TAB_COPY = {
  intro: localized({ ko: '소개', en: 'About' }),
  career: localized({ ko: '경력', en: 'Experience' }),
  skills: localized({ ko: '기술 스택', en: 'Tech stack' }),
  editBasic: localized({ ko: '기본 정보 편집', en: 'Edit basic info' }),
  export: localized({ ko: '내보내기', en: 'Export' }),
  share: localized({ ko: '공유', en: 'Share' }),
  edit: localized({ ko: '편집', en: 'Edit' }),
  emptyIntro: localized({ ko: '아직 소개가 없어요. 3~4문장으로 나를 소개해 보세요.', en: 'No intro yet. Introduce yourself in 3–4 sentences.' }),
  emptyCareer: localized({ ko: '아직 등록한 경력이 없어요.', en: 'No experience added yet.' }),
  emptySkills: localized({ ko: '아직 등록한 기술이 없어요.', en: 'No skills added yet.' }),
} as const

export const STAGE_TRACKER_COPY = { appliedOn: localized<(date: string) => string>({ ko: (date) => `${date} 지원`, en: (date) => `Applied ${date}` }), month: localized<(month: number) => string>({ ko: (month) => `${month}월`, en: (month) => MONTH_NAMES[month - 1] ?? String(month) }) } as const

export const CALENDAR_COPY = {
  openCalendar: localized({ ko: '달력 열기', en: 'Open calendar' }),
  addLabel: localized({ ko: '일정 추가', en: 'Add event' }),
  add: localized({ ko: '추가', en: 'Added' }),
  googleOn: localized({ ko: 'Google 캘린더 연결됨', en: 'Google Calendar connected' }),
  googleOff: localized({ ko: 'Google 연결 안 됨', en: 'Google not connected' }),
  empty: localized({ ko: '이날은 일정이 없어요.', en: 'No events this day.' }),
  deadline: localized({ ko: '마감', en: 'Deadline' }),
  hours: localized({ ko: '시간', en: 'Time' }),
  minutes: localized({ ko: '분', en: 'm' }),
} as const

export const MINUTE_MS = 60_000
export const MINUTES_PER_HOUR = 60

export const OFFER_ROW_COPY = { unread: localized({ ko: '안 읽음', en: 'Unread' }) } as const

export const FIT_BAR_DELAY = 150
export const FIT_BAR_STAGGER = 80
export const FIT_WARN = '!'

export const HEADER_COPY = {
  title: localized({ ko: '마이', en: 'My' }),
  offers: localized({ ko: '제안함', en: 'Offered' }),
  settings: localized({ ko: '설정', en: 'Settings' }),
  back: localized({ ko: '뒤로', en: 'Back' }),
  close: localized({ ko: '닫기', en: 'Close' }),
  save: localized({ ko: '저장', en: 'Save' }),
  saving: localized({ ko: '저장 중', en: 'Saving' }),
} as const

export const FOLLOW_COPY = { following: localized({ ko: '팔로잉', en: 'Following' }), follow: localized({ ko: '팔로우', en: 'Follow' }) } as const

export const OFFER_POSTING_COPY = localized({ ko: '함께 보낸 공고', en: 'Posting sent together' })

export const MONTH_COPY = { prev: localized({ ko: '이전 달', en: 'Previous month' }), next: localized({ ko: '다음 달', en: 'Next month' }) } as const

export const EDIT_PROFILE_TITLES = {
  basic: localized({ ko: '기본 정보', en: 'Basic info' }),
  intro: localized({ ko: '소개', en: 'About' }),
  career: localized({ ko: '경력', en: 'Experience' }),
  skills: localized({ ko: '기술 스택', en: 'Tech stack' }),
} as const

export const EDIT_LOADING_ROWS = {
  count: 4,
  lead: { size: 48, radius: radius.pill },
  lines: [
    { width: '60%', height: 16 },
    { width: '40%', height: 12 },
  ],
} as const

export const AVATAR_UPLOAD_FAILED = { title: localized({ ko: '사진을 올리지 못했어요', en: 'Couldn’t upload the photo' }), body: localized({ ko: '잠시 뒤에 다시 골라 주세요.', en: 'Please choose it again in a moment.' }) } as const

export const NAME_MAX = 20
export const HEADLINE_MAX = 40
export const INTRO_MAX = 500
export const TENURE_MAX = 20
export const TENURE_MAX_LABEL = localized({ ko: '20년차 이상', en: '20+ years' })
export const EDIT_AVATAR_SIZE = 64

export const EDIT_BASIC_COPY = {
  photo: localized({ ko: '프로필 사진 바꾸기', en: 'Change profile photo' }),
  photoNote: localized({ ko: '사진은 허브 프로필과\n이력서 템플릿에 함께 쓰여요.', en: 'Your photo is used on your hub profile\nand résumé templates.' }),
  name: localized({ ko: '이름', en: 'Name' }),
  headline: localized({ ko: '헤드라인', en: 'Headline' }),
  job: localized({ ko: '직군', en: 'Job family' }),
  years: localized({ ko: '연차', en: 'Experience' }),
  status: localized({ ko: '커리어 상태', en: 'Career status' }),
  offers: localized({ ko: '제안 받기', en: 'Receive offers' }),
  offersSub: localized({ ko: '허브에서 다른 사람이 제안을 보낼 수 있어요', en: 'Others on the hub can send you offers' }),
} as const

export const EDIT_INTRO_COPY = {
  label: localized({ ko: '소개', en: 'About' }),
  placeholder: localized({ ko: '어떤 일을 해 왔고, 요즘 무엇에 관심 있는지 적어 보세요.', en: 'Write what you’ve worked on and what you’re into these days.' }),
  polish: localized({ ko: 'AI로 다듬기', en: 'Polish with AI' }),
  note: localized({ ko: '허브 프로필 맨 위에 보여요. 3~4문장이면 충분해요.', en: 'Shown at the top of your hub profile. 3–4 sentences is enough.' }),
} as const

export const CAREER_COPY = {
  missing: localized({ ko: '회사, 직무, 기간을 채워 주세요', en: 'Fill in company, role, and dates' }),
  newCareer: localized({ ko: '새 경력', en: 'New experience' }),
  drag: localized({ ko: '끌어서 순서 바꾸기', en: 'Drag to reorder' }),
  up: localized({ ko: '위로 옮기기', en: 'Move up' }),
  down: localized({ ko: '아래로 옮기기', en: 'Move down' }),
  company: localized({ ko: '회사', en: 'Company' }),
  role: localized({ ko: '직무', en: 'Role' }),
  start: localized({ ko: '시작', en: 'Start' }),
  current: localized({ ko: '재직 중', en: 'Currently working' }),
  end: localized({ ko: '종료 (2024.02)', en: 'End (2024.02)' }),
  description: localized({ ko: '한 줄 설명', en: 'One-line description' }),
  remove: localized({ ko: '이 경력 삭제하기', en: 'Delete this experience' }),
  add: localized({ ko: '경력 추가', en: 'Add experience' }),
} as const

export const SKILLS_COPY = { search: localized({ ko: '기술 검색', en: 'Search skills' }) } as const

export const SETTINGS_TITLE = localized({ ko: '설정', en: 'Settings' })
export const SETTINGS_GROUPS = {
  general: localized({ ko: '일반', en: 'General' }),
  generalNote: localized({ ko: '앱 화면과 Bot 답변 언어가 함께 바뀌어요.', en: 'Changes both the app and Bot reply language.' }),
  notifications: localized({ ko: '알림', en: 'Notifications' }),
  hub: localized({ ko: '허브 공개', en: 'Hub visibility' }),
  etc: localized({ ko: '기타', en: 'Other' }),
} as const
export const SETTINGS_ROWS = {
  profilePublic: localized({ ko: '프로필 공개', en: 'Public profile' }),
  support: localized({ ko: '고객센터', en: 'Help center' }),
  legal: localized({ ko: '약관 및 정책', en: 'Terms and policies' }),
  logout: localized({ ko: '로그아웃', en: 'Sign out' }),
  withdraw: localized({ ko: '회원 탈퇴', en: 'Delete account' }),
} as const
export const LOGOUT_CONFIRM = { title: localized({ ko: '로그아웃할까요?', en: 'Sign out?' }), cancel: localized({ ko: '취소', en: 'Cancel' }), confirm: localized({ ko: '로그아웃', en: 'Sign out' }) } as const
export const WITHDRAW_CONFIRM = { title: localized({ ko: '회원 탈퇴할까요?', en: 'Delete your account?' }), cancel: localized({ ko: '취소', en: 'Cancel' }), confirm: localized({ ko: '탈퇴', en: 'Delete' }) } as const
export const WITHDRAW_REAUTH = {
  title: localized({ ko: '다시 로그인해 주세요', en: 'Please sign in again' }),
  body: localized({ ko: '탈퇴는 로그인한 지 10분 안에만 할 수 있어요. 다시 로그인한 뒤 탈퇴해 주세요.', en: 'You can only delete your account within 10 minutes of signing in. Sign in again, then delete it.' }),
  action: localized({ ko: '다시 로그인', en: 'Sign in again' }),
} as const
export const WITHDRAW_FAILED = { title: localized({ ko: '탈퇴하지 못했어요', en: 'Couldn’t delete your account' }), body: localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' }) } as const

export const COMPANY_REMOVE_CONFIRM = localized({ ko: '해제하기', en: 'Remove' })
export const COMPANY_STATE_LABEL = { EXPIRED: localized({ ko: '만료', en: 'Expired' }), VERIFIED: localized({ ko: '인증됨', en: 'Verified' }) } as const

export const OFFER_THREAD_COPY = {
  empty: localized({ ko: '첫 메시지를 보내 대화를 시작해 보세요.', en: 'Send the first message to start chatting.' }),
  retry: localized({ ko: '다시 보내기', en: 'Resend' }),
  placeholder: localized({ ko: '메시지를 입력해 주세요', en: 'Enter a message' }),
  more: localized({ ko: '더 보기', en: 'More' }),
  failMark: '!',
} as const
export const OFFER_THREAD_AVATAR = 36
export const OFFER_EMPTY_LIFT = 120
export const OFFER_EMPTY_PAD = 80
export const OFFER_SCROLL_PAD_BOTTOM = spacing[5]
export const OFFER_COMPOSER_HEIGHT = 52

export const OFFERS_COPY = {
  received: localized({ ko: '받은 제안', en: 'Received' }),
  sent: localized({ ko: '제안함', en: 'Offered' }),
  receivedTab: localized({ ko: '받은 제안', en: 'Received' }),
  sentTab: localized({ ko: '보낸 제안', en: 'Sent' }),
  emptyReceived: localized({ ko: '아직 받은 제안이 없어요.', en: 'No offers received yet.' }),
  emptySent: localized({ ko: '아직 보낸 제안이 없어요.', en: 'No offers sent yet.' }),
  footReceived: localized({ ko: '허브 프로필이 공개돼 있어야 제안을 받을 수 있어요.', en: 'Your hub profile must be public to receive offers.' }),
  footSent: localized({ ko: '상대가 읽으면 ‘읽음’으로 바뀌고, 수락하면 대화를 시작할 수 있어요.', en: 'It changes to ‘Read’ once they read it, and you can start chatting once they accept.' }),
  archivedTitle: localized({ ko: '보관한 제안', en: 'Archived offers' }),
} as const

export const OFFER_SKELETON_ROWS = { lead: 48, title: 16, line: 14, titleWidth: '40%', lineWidth: '90%' } as const
export const OFFER_ROW_ESTIMATE = 84
export const OFFER_ARCHIVED_PREVIEW_ROWS = 3
export const OFFER_LIST_PREVIEW_ROWS = 5

export const OFFER_DETAIL_COPY = {
  more: localized({ ko: '더 보기', en: 'More' }),
  hubProfile: localized({ ko: '허브 프로필 보기', en: 'View hub profile' }),
  received: localized({ ko: '받음', en: 'Received' }),
  sent: localized({ ko: '보냄', en: 'Sent' }),
  sendToBot: localized({ ko: 'Bot한테 이 공고 보내기', en: 'Send this posting to a Bot' }),
  declineTitle: localized({ ko: '이 제안을 거절할까요?', en: 'Decline this offer?' }),
  cancel: localized({ ko: '취소', en: 'Cancel' }),
  acceptReply: localized({ ko: '수락하고 답장하기', en: 'Accept and reply' }),
} as const
export const OFFER_AVATAR = 56

export const OFFER_REPLY_COPY = {
  title: localized({ ko: '어떻게 답장할까요?', en: 'How would you like to reply?' }),
  description: localized({ ko: '수락하면 내 연락처가 상대에게 보이고, 답장이 첫 메시지가 돼요.', en: 'If you accept, they’ll see your contact info, and your reply becomes the first message.' }),
  sending: localized({ ko: '보내는 중', en: 'Sending' }),
  send: localized({ ko: '수락하고 보내기', en: 'Accept and send' }),
  field: localized({ ko: '답장', en: 'Reply' }),
} as const
export const OFFER_REPLY_MAX = 500

export const ADD_EVENT_COPY = {
  title: localized({ ko: '어떤 일정을 추가할까요?', en: 'What event should I add?' }),
  date: localized({ ko: '날짜', en: 'Date' }),
  time: localized({ ko: '시간', en: 'Time' }),
  name: localized({ ko: '일정 이름', en: 'Event name' }),
  failed: localized({ ko: '일정을 추가하지 못했어요. 잠시 후 다시 해 주세요.', en: 'Couldn’t add the event. Please try again in a moment.' }),
} as const
export const EVENT_DEFAULT_HOUR = 9
export const DATE_FIELD_HEIGHT = 52
export const BLOCKED_AVATAR = 44
export const UNBLOCK_HEIGHT = 36
export const BLOCKED_ROW_HEIGHT = 72

export const MY_TABS: Option<MyTab>[] = [
  { key: 'profile', label: localized({ ko: '프로필', en: 'Profile' }) },
  { key: 'docs', label: localized({ ko: '서류', en: 'Documents' }) },
  { key: 'activity', label: localized({ ko: '내 활동', en: 'My activity' }) },
]
export const MY_TAB_DEFAULT: MyTab = 'profile'
export const ACTIVITY_SUB_DEFAULT: ActivitySub = 'applications'
export const LEAD_FADE_DISTANCE = 48
export const LEAD_FADE_STEPS = 8
export const LEAD_HIDDEN_BELOW = 0.25
export const SCROLL_THROTTLE = 16

export const LOCALE_RESTART = {
  title: localized({ ko: '언어를 바꿀까요?', en: 'Change the language?' }),
  body: localized({ ko: '앱을 다시 시작해서 고른 언어로 보여 드려요.', en: 'The app will restart in the language you chose.' }),
  confirm: localized({ ko: '바꾸기', en: 'Change' }),
} as const

export const LOCALE_SWITCH_FAILED = {
  title: localized({ ko: '언어를 바로 바꾸지 못했어요', en: 'Couldn’t switch the language right now' }),
  body: localized({ ko: '다음에 앱을 열 때 고른 언어로 보여 드려요.', en: 'You’ll see the language you chose the next time you open the app.' }),
} as const

export const SETTINGS_PICK_COPY = { apply: localized({ ko: '적용', en: 'Apply' }) } as const
export const SETTINGS_PICK_KEY = { locale: 'locale', career: 'careerStatusVisibility', contact: 'contactVisibility', tone: 'defaultTone' } as const

export const CAREER_SETTINGS_COPY = {
  title: localized({ ko: '커리어 상태', en: 'Career status' }),
  hideCompany: localized({ ko: '회사 숨기기', en: 'Hide from companies' }),
  verifiedSub: localized({ ko: '같은 회사 메일로 인증하거나 가입한 사람', en: 'People verified with or signed up using the same company email' }),
  unverifiedSub: localized({ ko: '같은 회사 이메일로 가입한 사람', en: 'People signed up with the same company email' }),
} as const

export const PUSH_DOC_COPY = {
  hubBadge: localized({ ko: '지원용 프로필', en: 'Application profile' }),
  title: localized({ ko: '지원용 프로필', en: 'Application profile' }),
  share: localized({ ko: '공유', en: 'Share' }),
  more: localized({ ko: '더 보기', en: 'More' }),
  editBasic: localized({ ko: '기본 정보 편집', en: 'Edit basic info' }),
  export: localized({ ko: '내보내기', en: 'Export' }),
  making: localized({ ko: '만드는 중', en: 'Creating' }),
  intro: localized({ ko: '소개', en: 'About' }),
  career: localized({ ko: '경력', en: 'Experience' }),
  skills: localized({ ko: '기술 스택', en: 'Tech stack' }),
  sendToBot: localized({ ko: 'Bot한테 보내기', en: 'Send to Bot' }),
  apply: localized({ ko: '이 서류로 지원하기', en: 'Apply with this document' }),
  applied: localized({ ko: '지원 완료', en: 'Applied' }),
} as const
export const PUSH_DOC_AVATAR = 84

export const APPLICATION_COPY = {
  bookmark: localized({ ko: '북마크', en: 'Bookmarks' }),
  unbookmark: localized({ ko: '북마크 해제', en: 'Remove bookmark' }),
  share: localized({ ko: '공유', en: 'Share' }),
  duties: localized({ ko: '하는 일', en: 'What you’ll do' }),
  requirements: localized({ ko: '자격 요건', en: 'Requirements' }),
  preferred: localized({ ko: '우대 사항', en: 'Preferred' }),
  conditions: localized({ ko: '근무 조건', en: 'Work conditions' }),
  appliedDoc: localized({ ko: '지원한 서류', en: 'Submitted documents' }),
  career: localized({ ko: '경력', en: 'Experience' }),
  newcomer: localized({ ko: '신입', en: 'Entry level' }),
} as const
export const APPLICATION_LOGO = 44
export const SOURCE_LINK_ICON = 14

export const DOC_VIEWER_COPY = {
  title: localized({ ko: '서류 보기', en: 'View document' }),
  share: localized({ ko: '공유', en: 'Share' }),
  more: localized({ ko: '더 보기', en: 'More' }),
  empty: localized({ ko: '미리보기는 곧 볼 수 있어요', en: 'Preview coming soon' }),
  sendToBot: localized({ ko: 'Bot한테 보내기', en: 'Send to Bot' }),
  toProfile: localized({ ko: '지원용 프로필로 전환', en: 'Switch to application profile' }),
  present: localized({ ko: '현재', en: 'Present' }),
} as const
export const DOC_VIEWER_SKELETON_HEIGHT = 420

export const FOLLOWS_COPY = { following: localized({ ko: '팔로잉', en: 'Following' }), followers: localized({ ko: '팔로워', en: 'Followers' }), search: localized({ ko: '이름이나 직무로 찾기', en: 'Search by name or role' }) } as const
export const FOLLOW_ROW_ESTIMATE = 72
export const POST_ROW_ESTIMATE = 92
export const SEARCH_FIELD_HEIGHT = 44
export const POSTS_DEFAULT_VIEW: PostsView = 'mine'
export const POSTS_DEFAULT_SORT: MyPostsSort = 'latest'
export const MY_POSTS_COPY = { more: localized({ ko: '더 보기', en: 'More' }) } as const

export const MY_TEXT = {
  today: localized({ ko: '오늘', en: 'Today' }),
  tomorrow: localized({ ko: '내일', en: 'Tomorrow' }),
  now: localized({ ko: '현재', en: 'Present' }),
  closed: localized({ ko: '마감', en: 'Closed' }),
  newcomer: localized({ ko: '신입', en: 'Entry level' }),
  accepted: localized({ ko: '수락함', en: 'Accepted' }),
  declined: localized({ ko: '거절함', en: 'Declined' }),
  newOffer: localized({ ko: '새 제안', en: 'New offer' }),
  read: localized({ ko: '읽음', en: 'Read' }),
  unread: localized({ ko: '읽지 않음', en: 'Not read' }),
  unverified: localized({ ko: '인증 전', en: 'Not verified' }),
  expired: localized({ ko: '만료', en: 'Expired' }),
  hideNoteUnverified: localized({ ko: '회사 메일로 인증하면 같은 회사 사람에게 더 정확하게 숨길 수 있어요.', en: 'Verify with your work email to hide from coworkers more accurately.' }),
  hideNoteOn: localized({ ko: '지금 다니는 회사 사람에게는 커리어 상태가 보이지 않아요.', en: 'People at your current company can’t see your career status.' }),
  count: localized<(count: number) => string>({ ko: (count) => `${count}개`, en: (count) => String(count) }),
  people: localized<(count: number) => string>({ ko: (count) => `${count}명`, en: (count) => `${count} ${plural(count, 'person', 'people')}` }),
  score: localized<(score: string) => string>({ ko: (score) => `${score}점`, en: (score) => `${score} pts` }),
  fitScore: localized<(score: string) => string>({ ko: (score) => `적합도 ${score}점`, en: (score) => `Fit ${score} pts` }),
  fitOutOf: localized<(score: string) => string>({ ko: (score) => `적합도 10점 만점에 ${score}점`, en: (score) => `Fit ${score} out of 10` }),
  tenure: localized<(years: number) => string>({ ko: (years) => `${years}년차`, en: (years) => `${years} ${plural(years, 'yr')}` }),
  dayTitle: localized<(date: string, weekday: string) => string>({ ko: (date, weekday) => `${date} ${weekday}요일`, en: (date, weekday) => `${weekday}, ${date}` }),
  declineBody: localized<(sender: string) => string>({ ko: (sender) => `${sender} 님에게 이번 제안은 정중히 거절한다고 전해요.`, en: (sender) => `Tell ${sender} you’re politely declining this offer.` }),
  replyPlaceholder: localized<(name: string) => string>({ ko: (name) => `${name} 님에게 답장을 써 주세요.`, en: (name) => `Write your reply to ${name}.` }),
  deleteDocBody: localized<(name: string) => string>({ ko: (name) => `${withObjectParticle(name)} 서류에서 지워요. 이 서류로 지원한 기록은 남아요.`, en: (name) => `${name} will be removed from your documents. Applications you sent with it will stay.` }),
  blockedOn: localized<(date: string) => string>({ ko: (date) => `${date} 차단`, en: (date) => `Blocked ${date}` }),
  careerDeleteBody: localized<(name: string) => string>({ ko: (name) => `${name} 경력을 프로필에서 지워요.`, en: (name) => `${name} will be removed from your profile.` }),
  hideFrom: localized<(company: string) => string>({ ko: (company) => `${company} 사람에게 숨기기`, en: (company) => `Hide from people at ${company}` }),
  toneRow: localized<(tone: string) => string>({ ko: (tone) => `말투 ${tone}`, en: (tone) => `Tone: ${tone}` }),
  themeRow: localized<(theme: string) => string>({ ko: (theme) => `${theme} 테마`, en: (theme) => `${theme} theme` }),
  verifiedPeriod: localized<(from: string, to: string) => string>({ ko: (from, to) => `${from} 인증 · ${to}까지`, en: (from, to) => `Verified ${from} · until ${to}` }),
  preview: localized<(name: string) => string>({ ko: (name) => `${name} 서류 미리보기`, en: (name) => `${name} document preview` }),
  skillAdd: localized<(skill: string) => string>({ ko: (skill) => `${skill} 추가`, en: (skill) => `Add ${skill}` }),
  mySkills: localized<(count: number) => string>({ ko: (count) => `내 기술 ${count}개`, en: (count) => `My skills ${count}` }),
  postingSent: localized<(sender: string) => string>({ ko: (sender) => `${sender} 님이 공고를 보냈어요`, en: (sender) => `${sender} sent you a posting` }),
  dayCell: localized<(title: string, count: number) => string>({ ko: (title, count) => `${title}, 일정 ${count}개`, en: (title, count) => `${title}, ${count} ${plural(count, 'event')}` }),
  receivedOffers: localized<(count: number) => string>({ ko: (count) => `받은 제안 ${count}개`, en: (count) => `${count} ${plural(count, 'offer')} received` }),
  blockedRow: localized<(count: number) => string>({ ko: (count) => `차단한 사람 ${count}명`, en: (count) => `Blocked people (${count})` }),
  blockConfirm: localized<(name: string) => string>({ ko: (name) => `${name} 님을 차단할까요?`, en: (name) => `Block ${name}?` }),
  followSeeAll: localized<(count: number) => string>({ ko: (count) => `${count}명 전체 보기 ›`, en: (count) => `See all ${count} ›` }),
  followerSee: localized<(count: number) => string>({ ko: (count) => `팔로워 ${count}명 보기 ›`, en: (count) => `See ${count} ${plural(count, 'follower')} ›` }),
  postsSeeAll: localized<(count: number) => string>({ ko: (count) => `${count}개 전체 보기 ›`, en: (count) => `See all ${count} ›` }),
  commentedSee: localized<(count: number) => string>({ ko: (count) => `댓글 단 글 ${count}개 보기 ›`, en: (count) => `See ${count} commented ${plural(count, 'post')} ›` }),
  pushSeeAll: localized<(count: number) => string>({ ko: (count) => `전체 ${count}개 보기`, en: (count) => `See all ${count}` }),
  sourceLink: localized<(company: string) => string>({ ko: (company) => `원문 보기 · ${company} 채용 사이트`, en: (company) => `View original · ${company} careers site` }),
  whoProfile: localized<(name: string) => string>({ ko: (name) => `${name} 허브 프로필 보기`, en: (name) => `View ${name}’s hub profile` }),
  postingBubble: localized<(company: string, title: string) => string>({ ko: (company, title) => `함께 보낸 공고 ${company} ${title}`, en: (company, title) => `Posting sent together: ${company} ${title}` }),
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
export const FAILED_JOB = ['FAILED', 'DEAD']
export const SOURCE_FAILED = 'FAILED'
export const SKILL_SUGGESTION_LIMIT = 3
export const STEP_STAGES: readonly (readonly ApplicationStage[])[] = [[], ['SCREENING'], ['INTERVIEW'], ['OFFER', 'ACCEPTED', 'REJECTED', 'WITHDRAWN']]
export const AVATAR_TEXT_RATIO = 0.31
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
