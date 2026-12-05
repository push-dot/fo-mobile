import { localized, plural } from '@/shared/i18n'
import { withObjectParticle } from '@/shared/utils/korean'
import type { AccessMode, A2uiResultActionId, ChatIntent, LinkKind } from '@push/api-client'
import { spacing } from '@/theme/tokens'
import type { Colors, MascotColor } from '@/theme/types'
import type { BotKind, ComposerLayout, QsRowParts, QsSources, QuickStart, SharedFileKind, AccessModeOption, LogoShape } from './types'

export const BUBBLE = [0.2, 0.9, 0.25, 1.15] as const

export const XL_CHAT_TRACKING = -0.315

export const QUICK_START_ACTION_GAP = 4

export const DEFAULT_ACCESS_MODE: AccessMode = 'AUTO'

export const ACCESS_TITLE = localized({ ko: 'Bot이 어떻게 실행할까요?', en: 'How should the Bot run?' })

export const ACCESS_MODES: readonly AccessModeOption[] = [
  { key: 'ALWAYS_ASK', label: localized({ ko: '항상 묻기', en: 'Always ask' }) },
  { key: 'AUTO', label: localized({ ko: '자동', en: 'Auto' }) },
  { key: 'BYPASS', label: localized({ ko: '바로 실행', en: 'Run right away' }) },
]

export const MICRO_CREDITS_PER_CREDIT = 6000


export const STOPPING_TEXT = localized({ ko: '중지하는 중', en: 'Stopping' })

export const AWAITING_TEXT = { approval: localized({ ko: '확인을 기다리고 있어요', en: 'Waiting for your OK' }), choice: localized({ ko: '답을 기다리고 있어요', en: 'Waiting for your answer' }) } as const

export const QUEUE_BUSY_COPY = {
  plain: localized({ ko: '지금 요청이 많아요. 잠시 뒤에 다시 보내 주세요.', en: 'We’re getting a lot of requests. Please send it again in a moment.' }),
  busy: localized<(sec: number) => string>({ ko: (sec) => `지금 요청이 많아요. ${sec}초 뒤에 다시 보내 주세요.`, en: (sec) => `We’re getting a lot of requests. Please send it again in ${sec}s.` }),
  billing: localized<(sec: number) => string>({ ko: (sec) => `결제 정보를 정리하고 있어요. ${sec}초 뒤에 다시 보내 주세요.`, en: (sec) => `We’re updating your billing info. Please send it again in ${sec}s.` }),
} as const
export const TRY_LATER = localized({ ko: '잠시 뒤에 다시 해 주세요.', en: 'Please try again in a moment.' })
export const DISCONNECT_REASON = localized({ ko: '연결이 끊겼어요', en: 'Disconnected' })
export const DEFAULT_ERROR_TEXT = localized({ ko: '작업을 이어가지 못했어요. 다시 보내 주세요.', en: 'Couldn’t continue the task. Please send it again.' })

export const UPLOAD_ERROR_CODE = 'UPLOAD_FAILED'
export const UPLOAD_ERROR_TEXT = localized({ ko: '파일을 올리지 못했어요. 네트워크를 확인하고 다시 올려 주세요.', en: 'Couldn’t upload the file. Check your network and upload it again.' })
export const CHAT_STOP_FORBIDDEN = localized({ ko: '다른 담당자가 시작한 작업이라 멈출 수 없어요', en: 'Someone else started this task, so you can’t stop it' })
export const CHAT_STOP_FAILED = localized({ ko: '멈추지 못했어요. 한 번 더 눌러 주세요', en: 'Couldn’t stop it. Tap once more' })

export const CONSENT_TITLE = localized({ ko: 'Bot을 쓰려면 동의가 필요해요', en: 'Bots need your consent to work' })
export const CONSENT_BODY = localized({ ko: '내 서류를 다른 Bot이 참고 자료로 써요.', en: 'Other Bots use your documents as reference.' })
export const PLAN_HEADER = localized({ ko: '플랜마다\n쓸 수 있는 양이 달라요', en: 'Each plan comes with\na different amount of usage' })
export const ACCOUNT_REFERENCE_TITLE = localized({ ko: 'Bot이 참고하는 내 정보', en: 'What Bots know about me' })
export const USAGE_TITLE = localized({ ko: '사용량', en: 'Usage' })
export const USAGE_BY_BOT_TITLE = localized({ ko: 'Bot별', en: 'By Bot' })
export const ACCOUNT_REFERENCE_NOTE = localized({ ko: '대화를 시작할 때 Bot이 이 정보부터 읽어요.', en: 'Bots read this first when a chat starts.' })
export const DOC_AI_MADE = localized({ ko: 'Bot으로 만듦', en: 'Made with Bot' })
export const FILE_SHARE_FAILED = localized({ ko: '파일을 공유하지 못했어요. 잠시 뒤에 다시 해 주세요.', en: 'Couldn’t share the file. Please try again in a moment.' })
export const FILE_SHARE_NOT_FINALIZED = localized({ ko: '아직 마무리되지 않은 서류라 공유할 수 없어요.', en: 'This document isn’t finished yet, so it can’t be shared.' })
export const PROFILE_SAVED = localized({ ko: '프로필을 고쳤어요.', en: 'Profile updated.' })
export const CONSENT_AGREE = localized({ ko: '동의하고 시작하기', en: 'Agree and start' })
export const DEFAULT_DOC = localized({ ko: '허브 프로필', en: 'Hub profile' })

export const CHAT_ATTACHMENT_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/markdown',
]
export const CHAT_ATTACHMENT_OPTIONS = { type: CHAT_ATTACHMENT_TYPES, copyToCacheDirectory: true }
export const CHAT_ATTACHMENT_OPTIONS_ANDROID = { type: [...CHAT_ATTACHMENT_TYPES, 'text/*', 'application/octet-stream'], copyToCacheDirectory: true }
export const CHAT_ATTACHMENT_NAME = /\.(pdf|docx|txt|md)$/i

export const COMPOSE = { top: 16, header: 44, side: 20, bottom: 8 }
export const ALL_DESCRIPTION_TOP = 6
export const ALL_FIELD_HEIGHT = 52

export const QUICK_STARTS: QuickStart[] = [
  {
    key: 'link', label: localized({ ko: '공고 링크로 맞추기', en: 'Tailor to a posting link' }), icon: 'qs-job-link', layout: 'link', action: localized({ ko: '맞추기 시작', en: 'Start tailoring' }), readsHub: true,
    title: localized({ ko: '어떤 공고에 맞출까요?', en: 'Which posting should I tailor to?' }), description: localized({ ko: '링크를 붙여넣으면 서류를 맞춰 고쳐요.', en: 'Paste a link and I’ll tailor your documents to it.' }),
  },
  {
    key: 'match', label: localized({ ko: '나에게 맞는 공고 찾기', en: 'Find postings for me' }), icon: 'qs-match', layout: 'match', action: localized({ ko: '공고 찾기', en: 'Find postings' }),
    title: localized({ ko: '이 조건으로 찾아볼까요?', en: 'Search with these filters?' }), description: '',
  },
  {
    key: 'gap', label: localized({ ko: '부족한 점 찾기', en: 'Find gaps' }), icon: 'qs-gap', layout: 'pick', action: localized({ ko: '부족한 점 찾기', en: 'Find gaps' }), listLabel: localized({ ko: '공고', en: 'Posting' }), openList: true, readsHub: true,
    title: localized({ ko: '어떤 공고와 비교할까요?', en: 'Which posting should I compare with?' }), description: localized({ ko: '공고 요건과 내 서류를 비교해요.', en: 'I’ll compare the posting’s requirements with your documents.' }),
  },
  {
    key: 'fit', label: localized({ ko: '적합도 보기', en: 'Check fit' }), icon: 'qs-fit', layout: 'pick', action: localized({ ko: '적합도 보기', en: 'Check fit' }), listLabel: localized({ ko: '공고', en: 'Posting' }), openList: true, readsHub: true,
    title: localized({ ko: '어떤 공고와 비교할까요?', en: 'Which posting should I compare with?' }), description: localized({ ko: '적합도를 보고, 이어서 점수를 올려요.', en: 'See your fit, then raise your score.' }),
  },
  {
    key: 'boost', label: localized({ ko: '점수 올리기', en: 'Raise score' }), icon: 'qs-boost', layout: 'pick', action: localized({ ko: '점수 올리기 시작', en: 'Start raising score' }), docLabel: localized({ ko: '올릴 서류', en: 'Document to improve' }), listLabel: localized({ ko: '공고', en: 'Posting' }),
    title: localized({ ko: '어떤 서류의 점수를 올릴까요?', en: 'Which document’s score should I raise?' }), description: localized({ ko: '공고에 맞춰 최대 5번까지 고쳐요.', en: 'I’ll revise it up to 5 times to match the posting.' }),
  },
  {
    key: 'deadline', label: localized({ ko: '마감 임박 공고 정리', en: 'Sum up closing postings' }), icon: 'qs-deadline', layout: 'pick', instant: true,
    title: localized({ ko: '마감 임박 공고 정리', en: 'Sum up closing postings' }), description: '',
  },
  {
    key: 'status', label: localized({ ko: '지원 현황 정리', en: 'Sum up applications' }), icon: 'qs-status', layout: 'status', multi: true, action: { countLabel: localized<(count: number) => string>({ ko: (count) => `${count}개 정리하기`, en: (count) => `Sum up ${count}` }) },
    title: localized({ ko: '어떤 지원을 정리할까요?', en: 'Which applications should I sum up?' }), description: localized({ ko: '단계별로 지금 상황과 다음에 할 일을 정리해요.', en: 'I’ll lay out where each stage stands and what to do next.' }),
  },
  {
    key: 'calendar', label: localized({ ko: '캘린더 관리', en: 'Manage calendar' }), icon: 'qs-calendar', layout: 'calendar', action: { tasks: true },
    title: localized({ ko: '캘린더로 무엇을 할까요?', en: 'What should I do with your calendar?' }), description: localized({ ko: '지원·면접·마감·커피챗을 한곳에서 정리해요.', en: 'Keep applications, interviews, deadlines, and coffee chats in one place.' }),
  },
  {
    key: 'hub', label: localized({ ko: '허브 프로필 다듬기', en: 'Polish hub profile' }), icon: 'qs-hub', layout: 'cards', multi: true, grid: true, action: localized({ ko: '다듬기 시작', en: 'Start polishing' }), readsHub: true,
    title: localized({ ko: '어떤 부분을 다듬을까요?', en: 'Which parts should I polish?' }), description: localized({ ko: '바꾸기 전에 먼저 보여 드려요.', en: 'I’ll show you before changing anything.' }),
  },
  {
    key: 'exp', label: localized({ ko: '경험 만들기', en: 'Build experience' }), icon: 'qs-experience', layout: 'cards', action: localized({ ko: '프로젝트 기획 시작', en: 'Start project plan' }), custom: localized({ ko: '직접 입력하기', en: 'Type your own' }), customHeight: 54,
    title: localized({ ko: '어떤 경험을 만들까요?', en: 'What experience should I help build?' }), description: localized({ ko: '갭 분석에서 부족했던 경험이에요.', en: 'Experience your gap analysis found missing.' }),
  },
  {
    key: 'reply', label: localized({ ko: '제안 답장 쓰기', en: 'Reply to an offer' }), icon: 'qs-reply', layout: 'reply',
    title: localized({ ko: '어떤 제안에 답장할까요?', en: 'Which offer should I reply to?' }), description: localized({ ko: '제안 내용과 내 프로필을 읽고 답장 초안을 써요.', en: 'I’ll read the offer and your profile, then draft a reply.' }),
  },
  {
    key: 'coffee', label: localized({ ko: '커피챗 제안 쓰기', en: 'Request a coffee chat' }), icon: 'qs-coffee', layout: 'pick', action: localized({ ko: '제안 글 쓰기', en: 'Write request' }),
    title: localized({ ko: '누구에게 제안할까요?', en: 'Who should I reach out to?' }), description: localized({ ko: '상대 프로필과 내 경력을 읽고 제안 글을 써요.', en: 'I’ll read their profile and your career, then write a request.' }),
  },
  {
    key: 'post', label: localized({ ko: '커리어 글 쓰기', en: 'Write a career post' }), icon: 'qs-post', layout: 'cards', action: localized({ ko: '초안 쓰기', en: 'Write draft' }), custom: localized({ ko: '직접 주제 정하기', en: 'Pick my own topic' }),
    title: localized({ ko: '어떤 이야기를 쓸까요?', en: 'What story should I write?' }), description: localized({ ko: '내 활동에서 쓸 만한 주제를 골라 봤어요.', en: 'I picked topics worth writing about from your activity.' }),
  },
]

export const CALENDAR_TASKS = localized({
  ko: ['이번 주 정리하기', '마감일 넣기', '면접·커피챗 잡기', '준비 알림 만들기'],
  en: ['Sum up this week', 'Add deadlines', 'Set up interviews & coffee chats', 'Create prep reminders'],
})

export const CALENDAR_ASKS = localized<Readonly<Record<string, readonly [string, string]>>>({
  ko: {
    '마감일 넣기': ['마감일 넣기', '북마크한 공고의 마감일을 캘린더에 넣어 주세요'],
    '면접·커피챗 잡기': ['면접·커피챗 잡기', '면접과 커피챗 일정을 캘린더에 잡아 주세요'],
    '준비 알림 만들기': ['준비 알림 만들기', '다가오는 일정마다 준비할 일을 알림으로 만들어 주세요'],
  },
  en: {
    'Add deadlines': ['Add deadlines', 'Add the deadlines of my bookmarked postings to my calendar'],
    'Set up interviews & coffee chats': ['Set up interviews & coffee chats', 'Put my interviews and coffee chats on my calendar'],
    'Create prep reminders': ['Create prep reminders', 'Create reminders for what to prepare before each upcoming event'],
  },
})

export const WEEK_ASK = { title: localized({ ko: '이번 주 일정 정리', en: 'Sum up this week’s schedule' }), plain: localized({ ko: '이번 주 일정을 정리해 주세요', en: 'Sum up my schedule for this week' }), count: localized<(events: number) => string>({ ko: (events) => `이번 주 일정 ${events}건을 정리해 주세요`, en: (events) => `Sum up my ${events} ${plural(events, 'event')} this week` }) } as const

export const READ_OFF_CODE = 'FILES_READ_OFF'
export const READ_OFF_TEXT = localized({ ko: '내 자료 읽기가 꺼져 있어서 마이 › 서류와 북마크 공고를 읽을 수 없어요. 서류를 직접 첨부하거나, 설정에서 내 자료 읽기를 켜 주세요.', en: 'Reading your files is off, so I can’t read My › Documents or bookmarked postings. Attach a document yourself, or turn on file reading in Settings.' })
export const READ_OFF_ATTACH = localized({ ko: '서류 첨부', en: 'Attach document' })
export const READ_OFF_SETTINGS = localized({ ko: '설정 열기', en: 'Open Settings' })

export const APPLY_COPY = { to: localized<(company: string) => string>({ ko: (company) => `${company}에 바로 지원해 줘`, en: (company) => `Apply to ${company} now` }), plain: localized({ ko: '바로 지원해 줘', en: 'Apply now' }) } as const
export const SAVE_RETRY_TEXT = localized({ ko: '내 서류에 저장해 줘', en: 'Save it to my documents' })

export const UNDO_LABEL = localized({ ko: '되돌리기', en: 'Undo' })

const USAGE_BODY = localized({ ko: '이번 달 사용량을 모두 썼어요.', en: 'You’ve used up this month’s usage.' })

export const ERROR_TEXT: Record<string, string> = {
  FEATURE_DISABLED: USAGE_BODY,
  INSUFFICIENT_CREDITS: USAGE_BODY,
  PLAN_REQUIRED: localized({ ko: '플랜을 올리면 쓸 수 있어요.', en: 'Upgrade your plan to use this.' }),
  [READ_OFF_CODE]: READ_OFF_TEXT,
  QUEUE_BUSY: QUEUE_BUSY_COPY.plain,
  APPROVAL_ALREADY_RESOLVED: localized({ ko: '이미 답한 요청이에요.', en: 'You already answered this request.' }),
  APPROVAL_EXPIRED: localized({ ko: '시간이 지나서 답할 수 없어요. 다시 보내 주세요.', en: 'Too much time has passed to answer. Please send it again.' }),
  NOT_CONFIGURED: localized({ ko: '지금은 Bot을 쓸 수 없어요. 잠시 뒤에 다시 해 주세요.', en: 'Bots aren’t available right now. Please try again in a moment.' }),
}

export const PLAN_REQUIRED_CODE = 'PLAN_REQUIRED'

export const HUB_DOC_ID = 'hub-profile'

export const QS_LIST_LAYOUTS: readonly string[] = ['pick', 'status', 'reply']

export const QS_ROW_HEIGHT = { status: 56, logo: 60, base: 58 } as const

export const QS_MARK_SIZE = { status: 40, base: 44 } as const

export const QS_ADD_CHIP_HIT = 34

export const QS_COPY = {
  loadFailed: localized({ ko: '불러오지 못했어요. 닫았다가 다시 열어 주세요.', en: 'Couldn’t load. Close and open it again.' }),
  loading: localized({ ko: '불러오는 중이에요', en: 'Loading' }),
  chipPlaceholder: localized({ ko: '예: 판교, Kafka', en: 'e.g. Pangyo, Kafka' }),
  addChip: localized({ ko: '조건 추가', en: 'Add filter' }),
  fitFilter: localized({ ko: '적합도 7점 이상인 공고만 보여 드려요', en: 'Only showing postings with a fit of 7 or higher' }),
  fitFilterLabel: localized({ ko: '적합도 7점 이상인 공고만', en: 'Only fit 7 or higher' }),
  paste: localized({ ko: '붙여넣기', en: 'Paste' }),
  copiedLink: localized({ ko: '복사한 링크', en: 'Copied link' }),
  urlPlaceholder: 'https://',
  linkLabel: localized({ ko: '공고 링크', en: 'Posting link' }),
  weekCount: localized<(events: number) => string>({ ko: (events) => `이번 주 ${events}건`, en: (events) => `${events} this week` }),
} as const

export const BACK_LABEL = localized({ ko: '뒤로', en: 'Back' })

export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })

export const ACCOUNT_AVATAR_SIZE = 76

export const ACCOUNT_COPY = {
  title: localized({ ko: '계정', en: 'Account' }),
  role: localized({ ko: '희망 직무', en: 'Desired role' }),
  tenure: localized({ ko: '연차', en: 'Experience' }),
  tenureYears: localized<(years: number) => string>({ ko: (years) => `${years}년차`, en: (years) => `${years} yrs` }),
  talk: localized({ ko: '대화', en: 'Chats' }),
  tone: localized({ ko: '말투', en: 'Tone' }),
  access: localized({ ko: '실행 방식', en: 'Run mode' }),
  usage: localized<(percent: string) => string>({ ko: (percent) => `이번 달 사용량 ${percent}`, en: (percent) => `${percent} used this month` }),
} as const

export const PLANS = [
  { key: 'ULTRA', price: localized({ ko: '$100 / 월', en: '$100 / mo' }), features: [localized({ ko: 'PRO의 4배 사용량', en: '4× PRO usage' }), localized({ ko: '역량 보완 프로젝트 무제한', en: 'Unlimited skill-building projects' })] },
  { key: 'PRO', price: localized({ ko: '$30 / 월', en: '$30 / mo' }), features: [localized({ ko: 'FREE의 15배 사용량', en: '15× FREE usage' })] },
  { key: 'FREE', price: localized({ ko: '무료', en: 'Free' }), features: [localized({ ko: '기본 사용량', en: 'Basic usage' })] },
] as const

export const PLAN_COPY = {
  title: localized({ ko: '플랜', en: 'Plans' }),
  current: localized({ ko: '지금 쓰는 중', en: 'Current' }),
  recommended: localized({ ko: '추천', en: 'Recommended' }),
  ultraActive: localized({ ko: '지금 ULTRA를 쓰고 있어요', en: 'You’re on ULTRA' }),
  upgrade: localized({ ko: 'ULTRA로 업그레이드', en: 'Upgrade to ULTRA' }),
  buyCredits: localized({ ko: '크레딧 구매', en: 'Buy credits' }),
} as const

export const USAGE_COPY = {
  thisMonth: localized({ ko: '이번 달', en: 'This month' }),
  refill: localized<(day: string) => string>({ ko: (day) => `${day}에 다시 채워져요.`, en: (day) => `Refills on ${day}.` }),
} as const

export const USAGE_GROW_MS = 150

export const MEMORY_MAX = 300

export const MEMORIES_COPY = {
  title: localized({ ko: '기억', en: 'Memory' }),
  intro: localized({ ko: 'Bot이 대화하면서 기억해 둔 내용이에요. 모든 Bot이 함께 봐요.', en: 'Things Bots remembered from your chats. All Bots share them.' }),
  emptyTitle: localized({ ko: '아직 기억한 내용이 없어요', en: 'Nothing remembered yet' }),
  emptyBody: localized({ ko: '원하는 조건이나 취향을 말해 주면 Bot이 기억해 둬요.', en: 'Tell a Bot your preferences and it will remember them.' }),
  failed: localized({ ko: '기억을 불러오지 못했어요.', en: 'Couldn’t load memory.' }),
  retry: localized({ ko: '다시 시도', en: 'Try again' }),
  editHint: localized({ ko: '눌러서 고치거나 지울 수 있어요.', en: 'Tap to edit or delete.' }),
  save: localized({ ko: '저장', en: 'Save' }),
  cancel: localized({ ko: '취소', en: 'Cancel' }),
  remove: localized({ ko: '지우기', en: 'Clear' }),
  clear: localized({ ko: '모두 지우기', en: 'Clear all' }),
  clearTitle: localized({ ko: '기억을 모두 지울까요?', en: 'Clear all memory?' }),
  clearBody: localized({ ko: '지운 기억은 되돌릴 수 없어요.', en: 'Cleared memory can’t be restored.' }),
} as const

export const ENTRY_COPY = {
  share: localized({ ko: '공유', en: 'Share' }),
  preview: localized({ ko: '미리보기', en: 'Preview' }),
} as const

export const GLASS_BUTTON_SIZE = 44

export const PAGE_MODAL_MPAGE = { top: 14, below: 4, side: 16, spacer: 52, inset: 20 } as const

export const PAGE_MODAL_SHEET = { top: 17, header: 52, side: 16, bottom: 4 } as const

export const PAGE_MODAL_FOOTER_PAD = { ios: 6, android: 10 } as const

export const PAGE_MODAL_FOOTER_ROOM = 80

export const PAGE_MODAL_FADE_LOCATIONS = [0, 0.72, 1] as const

export const COMPOSER_GEOMETRY = { maxLines: 5, row: 44, pillPad: 4, disc: 36 } as const

export const COMPOSER_COPY = {
  attach: localized({ ko: '첨부', en: 'Attach' }),
  mention: localized({ ko: '언급', en: 'Mention' }),
  message: localized({ ko: '메시지', en: 'Message' }),
  stop: localized({ ko: '중지', en: 'Stop' }),
  send: localized({ ko: '보내기', en: 'Send' }),
  detachSuffix: localized({ ko: '첨부 빼기', en: 'Remove attachment' }),
} as const

export const MENTION_MARK = '@'

export const STATUS_TONE_COLOR = { neutral: 't2', help: 'orange', quiet: 't3' } as const

export const STATUS_MASCOT_SIZE = { xl: 28, base: 24 } as const

export const STATUS_TICK_MS = 1000

export const AWAITING_CONFIRM_PREFIX = localized({ ko: '확인', en: 'Waiting for your OK' })

export const AWAITING_CARD_ID = 'awaiting'

export const NUMBER_COL = 24

export const MARK_PAD = { left: 2, right: 1.5 } as const

export const REVIEW_COPY = {
  apply: localized({ ko: '적용', en: 'Apply' }),
  added: localized({ ko: '새 줄', en: 'New line' }),
  removed: localized({ ko: '이전 줄', en: 'Previous line' }),
  plus: '+',
  minus: '−',
} as const

export const MATERIAL_PICKER_COPY = {
  title: localized({ ko: '자료 고르기', en: 'Pick material' }),
  other: localized({ ko: '다른 곳에서', en: 'From elsewhere' }),
  pickFile: localized({ ko: '파일에서 고르기', en: 'Choose from files' }),
  pasteLink: localized({ ko: '링크 붙여넣기', en: 'Paste link' }),
  insert: localized({ ko: '넣기', en: 'Add' }),
  addCount: localized<(count: number) => string>({ ko: (count) => `${count}개 추가`, en: (count) => `Add ${count}` }),
  urlPlaceholder: 'https://',
  linkLabel: localized({ ko: '링크', en: 'Links' }),
} as const

export const BUBBLE_PAD_X = 15

export const BUBBLE_RATIO = { bot: 0.88, user: 0.82 } as const

export const BUBBLE_CHROME = { user: 30, queued: 27 } as const

export const BULLET = { dot: 6, indent: 1, gap: 13 } as const

export const SOURCES_LABEL = localized({ ko: '출처:', en: 'Source:' })

export const XL_LINE = { fontSize: 21, lineHeight: 31, letterSpacing: XL_CHAT_TRACKING } as const

export const QUICK_START_ROW_LABEL = localized({ ko: '빠른 시작', en: 'Quick start' })

export const UNDONE_TEXT = localized({ ko: '되돌렸어요', en: 'Undone' })

export const MENTION_EMPTY = localized<(query: string) => string>({ ko: (query) => `“${query}”에 맞는 항목이 없어요`, en: (query) => `Nothing matches “${query}”` })

export const MENTION_MARK_SIZE = 36

export const FIND_COPY = {
  label: localized({ ko: '채팅에서 찾기', en: 'Find in chat' }),
  older: localized({ ko: '이전 결과', en: 'Previous result' }),
  newer: localized({ ko: '다음 결과', en: 'Next result' }),
  close: localized({ ko: '찾기 닫기', en: 'Close find' }),
} as const

export const CREDIT_ACTION_LABEL = { plan: localized({ ko: '플랜 업그레이드', en: 'Upgrade plan' }), credits: localized({ ko: '크레딧 구매', en: 'Buy credits' }) } as const

export const NEW_MESSAGES = localized<(count: number) => string>({ ko: (count) => `새 메시지 ${count}개`, en: (count) => `${count} new ${plural(count, 'message')}` })

export const MENTION_APPEAR_MS = 250

export const MARK_DEFAULT_SIZE = 44

export const LOGO_SHAPE: Readonly<Record<number, LogoShape>> = {
  34: { radius: 11, font: 14 },
  40: { radius: 13, font: 15 },
  44: { radius: 14, font: 17 },
}

export const MARK_RATIO = { radius: 0.31, font: 0.38, roundFont: 0.32 } as const

export const DOWNLOAD_ERRORS = {
  noDocument: 'no document to export',
  document: 'document',
  noVersion: 'has no version',
  unsupported: 'unsupported download url',
  failed: 'download failed:',
} as const

export const HUB_PROFILE_KIND = 'HUB_PROFILE'

export const MENTION_BOOKMARK_LIMIT = 20

export const QUICK_START_SOURCE_LIMIT = 50







export const HTTP_STATUS = { forbidden: 403, notFound: 404, conflict: 409 } as const

export const QUEUE_BUSY_CODE = 'QUEUE_BUSY'

export const BILLING_LOCKED_REASON = 'BILLING_LOCKED'

export const PUSH_ADDRESS = 'push'

export const RUN_ITEM_PREFIX = { user: 'u-', error: 'err-' } as const

export const TOKEN_FLUSH_MS = 16


export const CHAT_CACHE_OPTIONS = { gcTime: Infinity, staleTime: Infinity, structuralSharing: false } as const

export const CHAT_RUN_FLOW_KEY = 'chat-run-engine'

export const BOT_NAME_SUFFIX = /(?:\uBD07|Bot)$/

export const UNSAFE_FILE_CHARS = /[^\w.가-힣-]/g

export const DOTS_ONLY = /^\.*$/

export const START_CHAT_FAILED = localized({ ko: '대화를 시작하지 못했어요', en: 'Couldn’t start the chat' })

export const OPEN_FILE_FAILED = localized({ ko: '파일을 열지 못했어요', en: 'Couldn’t open the file' })

export const UNDO_FAILED = localized({ ko: '되돌리지 못했어요', en: 'Couldn’t undo' })

export const CONSENT_SAVE_FAILED = localized({ ko: '동의를 바꾸지 못했어요', en: 'Couldn’t change consent' })

export const ME_FALLBACK_NAME = localized({ ko: '나', en: 'Me' })

export const GIVEN_NAME_LENGTH = 2

export const BYTES_PER_KB = 1000

export const MENTION_GROUP_TITLES = { jobs: localized({ ko: '북마크 공고', en: 'Bookmarked postings' }), docs: localized({ ko: '마이 › 서류', en: 'My › Documents' }), links: localized({ ko: '내 링크', en: 'My links' }) } as const

export const CHAT_ROUTES = {
  review: '/review',
} as const

export const PDF_MIME = 'application/pdf'

export const HEADER_INSET = { ios: 12, android: 8 } as const

export const APPEAR = {
  up: { ms: 300, dy: 10, scale: 1 },
  bubble: { ms: 400, dy: 18, scale: 0.94 },
  fade: { ms: 250, dy: 10, scale: 1 },
} as const

export const CREDIT_BANNER_COPY = { spent: localized({ ko: '사용량을 모두 썼어요', en: 'You’ve used up your usage' }), refill: localized<(day: string) => string>({ ko: (day) => `${day}에 채워져요`, en: (day) => `Refills on ${day}` }) } as const

export const A2UI_MISSING_TOKENS = 'A2UI theme is missing colour tokens:'

export const AGO_COPY = { now: localized({ ko: '방금', en: 'Just now' }), minutes: localized<(n: number) => string>({ ko: (n) => `${n}분 전`, en: (n) => `${n}m ago` }), hours: localized<(n: number) => string>({ ko: (n) => `${n}시간 전`, en: (n) => `${n}h ago` }), yesterday: localized({ ko: '어제', en: 'Yesterday' }) } as const

export const MINUTE_MS = 60_000

export const SIZE_UNIT_KB = 'KB'


export const FIND_DEBOUNCE_MS = 300

export const SAY_FOCUS_DELAY_MS = 50

export const MATERIAL_RECENT = 3

export const ATTACH_REJECTED = { title: localized({ ko: '올릴 수 없는 파일이에요', en: 'This file can’t be uploaded' }), body: localized({ ko: 'PDF, Word, 텍스트 파일만 올릴 수 있어요.', en: 'Only PDF, Word, and text files can be uploaded.' }) } as const

export const MATERIAL_CHANGE_COPY = {
  title: localized({ ko: '어떤 자료로 바꿀까요?', en: 'Which material should I switch to?' }),
  fromDocs: localized({ ko: '내 서류에서', en: 'From my documents' }),
  fromBookmarks: localized({ ko: '북마크한 공고에서', en: 'From bookmarked postings' }),
  fromFile: localized({ ko: '파일에서 고르기', en: 'Choose from files' }),
  fromLink: localized({ ko: '링크 붙여넣기', en: 'Paste link' }),
  docsTitle: localized({ ko: '내 서류', en: 'My documents' }),
  docsEmpty: localized({ ko: '올린 서류가 아직 없어요', en: 'No uploaded documents yet' }),
  bookmarksTitle: localized({ ko: '북마크한 공고', en: 'Bookmarked postings' }),
  bookmarksEmpty: localized({ ko: '북마크한 공고가 아직 없어요', en: 'No bookmarked postings yet' }),
  linkTitle: localized({ ko: '링크를 붙여넣어 주세요', en: 'Paste a link' }),
  linkPlaceholder: 'https://',
  linkConfirm: localized({ ko: '넣기', en: 'Add' }),
  seeAll: localized({ ko: '전체 보기', en: 'See all' }),
} as const

export const BOT_COPY = {
  suffix: 'Bot',
  ask: localized<(bot: string) => string>({ ko: (bot) => `${bot}에게 물어보기`, en: (bot) => `Ask ${bot}` }),
  companyGreeting: localized<(bot: string, posting?: string | null) => string>({
    ko: (bot, posting) => `안녕하세요. ${bot}이에요. ${posting ? `${posting} 공고를 기준으로 서류를 챙길게요. ` : ''}무엇부터 할까요?`,
    en: (bot, posting) => `Hi, I’m ${bot}. ${posting ? `I’ll prepare your documents for the ${posting} posting. ` : ''}Where should we start?`,
  }),
  threadGreeting: localized<(bot: string, posting?: string | null) => string>({
    ko: (bot, posting) => `안녕하세요. ${bot}이에요.${posting ? ` 이 회사 ${posting} 공고를 기준으로 서류를 챙길게요.` : ''}`,
    en: (bot, posting) => `Hi, I’m ${bot}.${posting ? ` I’ll prepare your documents for this company’s ${posting} posting.` : ''}`,
  }),
  pushGreeting: localized({ ko: '안녕하세요. Push Bot이에요. 공고 찾기부터 서류, 지원까지 함께 챙길게요. 무엇부터 할까요?', en: 'Hi, I’m Push Bot. I’ll help with everything from finding postings to documents and applying. Where should we start?' }),
  chip: localized<(noun: string) => string>({ ko: (noun) => `이 ${noun}로 무엇을 할까요?`, en: (noun) => `What should I do with this ${noun.toLowerCase()}?` }),
  working: localized({ ko: '작업 중에도 말할 수 있어요', en: 'You can talk while I work' }),
} as const

export const CHIP_NOUN = { document: localized({ ko: '서류', en: 'Document' }), posting: localized({ ko: '공고', en: 'Posting' }), link: localized({ ko: '링크', en: 'Link' }), file: localized({ ko: '서류', en: 'Document' }) } as const

const TRASH = { systemImage: 'trash', icon: 'delete', destructive: true } as const

export const HEADER_MENU = {
  profile: { id: 'profile', label: localized({ ko: '프로필 보기', en: 'View profile' }), systemImage: 'person', icon: 'user' },
  find: { id: 'find', label: localized({ ko: '채팅에서 찾기', en: 'Find in chat' }), systemImage: 'magnifyingglass', icon: 'search' },
  clear: { id: 'clear', label: localized({ ko: '대화 지우기', en: 'Clear chat' }), ...TRASH },
  delete: { id: 'delete', label: localized({ ko: '삭제', en: 'Delete' }), ...TRASH },
} as const

export const HEADER_MENU_COPY = {
  clear: {
    title: localized({ ko: 'Push Bot과 나눈 대화를 지울까요?', en: 'Clear your chat with Push Bot?' }),
    body: localized({ ko: '대화 내용이 모두 지워지고 되돌릴 수 없어요. 내 서류에 저장한 파일과 자료는 그대로 남아요.', en: 'Your whole chat will be erased and can’t be restored. Files and materials saved to your documents will stay.' }),
    cancel: localized({ ko: '취소', en: 'Cancel' }),
    confirm: localized({ ko: '지우기', en: 'Clear' }),
  },
  delete: {
    body: localized({ ko: '이 Bot과 나눈 대화와 작업 기록이 모두 지워지고 되돌릴 수 없어요. 내 서류에 저장한 파일은 그대로 남아요.', en: 'All chats and task history with this Bot will be erased and can’t be restored. Files saved to your documents will stay.' }),
    cancel: localized({ ko: '취소', en: 'Cancel' }),
    confirm: localized({ ko: '삭제', en: 'Delete' }),
  },
  deleteTitle: localized<(bot: string) => string>({ ko: (bot) => `${bot}을 삭제할까요?`, en: (bot) => `Delete ${bot}?` }),
} as const

export const PLAN_REQUIRED_COPY = { open: localized({ ko: '플랜을 올리면 쓸 수 있어요.', en: 'Upgrade your plan to use this.' }), bare: localized({ ko: '지금 플랜에서는 쓸 수 없어요.', en: 'Not available on your current plan.' }) } as const

export const USAGE_EXHAUSTED_CODES: ReadonlySet<string> = new Set(['FEATURE_DISABLED', 'INSUFFICIENT_CREDITS'])

export const RUNNING_ROW = { type: 'running', id: 'running' } as const

export const GREETING_ROW_ID = 'greeting'

export const CONSENT_ASK_KIND = 'push'

export const HEADER_PILL = { max: 210, maxXl: 220, mascot: 32, padLeft: 6, padRight: 14 } as const

export const HEADER_PILL_COPY = { more: localized({ ko: '더 보기', en: 'More' }), botHome: localized({ ko: 'Bot 홈', en: 'Bot home' }), profile: localized<(bot: string) => string>({ ko: (bot) => `${bot} 프로필 보기`, en: (bot) => `View ${bot} profile` }) } as const

export const HEADER_PILL_ICONS = { botHome: 'line.3.horizontal', back: 'chevron.left' } as const

export const BOT_CHAT_COPY = { loadFailed: localized({ ko: '대화를 불러오지 못했어요', en: 'Couldn’t load the chat' }), retry: localized({ ko: '다시 시도', en: 'Try again' }) } as const

export const BOT_CHAT_LAYOUT = { composerBottom: 6, atBottom: 40, itemSize: 72, scrollThrottle: 100, startThreshold: 1, matchPosition: 0.5 } as const

export const OPEN_REST_MS = 800

export const STATUS_STEPS = [
  localized({ ko: '서류를 읽는 중', en: 'Reading documents' }),
  localized({ ko: '공고 요건을 읽는 중', en: 'Reading requirements' }),
  localized({ ko: '필수·우대 스택을 뽑는 중', en: 'Extracting required and preferred stacks' }),
  localized({ ko: '기술 스택을 비교하는 중', en: 'Comparing tech stacks' }),
  localized({ ko: '경력 수준을 비교하는 중', en: 'Comparing experience levels' }),
  localized({ ko: '적합도를 계산하는 중', en: 'Calculating fit' }),
  localized({ ko: '고칠 곳을 고르는 중', en: 'Choosing what to fix' }),
  localized({ ko: '경력 섹션을 쓰는 중', en: 'Writing experience section' }),
  localized({ ko: '자기소개서를 쓰는 중', en: 'Writing cover letter' }),
  localized({ ko: '서류 양식을 고르는 중', en: 'Choosing a template' }),
  localized({ ko: 'PDF로 만드는 중', en: 'Making a PDF' }),
  localized({ ko: '결과를 검토하는 중', en: 'Reviewing results' }),
  localized({ ko: '내 서류에 저장하는 중', en: 'Saving to your documents' }),
] as const

export const STATUS_COPY = {
  queue: localized({ ko: '순서를 기다리는 중', en: 'Waiting in line' }),
  think: localized({ ko: '생각 중', en: 'Thinking' }),
  stopResumable: localized({ ko: '작업을 중지했어요. 어떻게 할지 알려 주세요.', en: 'Task stopped. Tell me what to do next.' }),
  stopDropped: localized({ ko: '중지했어요. 고치던 내용은 반영하지 않았어요.', en: 'Stopped. Edits in progress weren’t applied.' }),
  errorSentence: localized({ ko: '작업 중 문제가 생겼어요.', en: 'Something went wrong during the task.' }),
  errorRetry: localized({ ko: '다시 해 볼까요?', en: 'Want to try again?' }),
  elapsed: localized<(minutes: number, seconds: number) => string>({ ko: (minutes, seconds) => (minutes ? `${minutes}분 ${seconds}초` : `${seconds}초`), en: (minutes, seconds) => (minutes ? `${minutes}m ${seconds}s` : `${seconds}s`) }),
  storedThinking: ['생각 중', '생각하는 중…'],
} as const

export const LINK_KIND_LABEL: Readonly<Record<LinkKind, string>> = {
  job: localized({ ko: '공고', en: 'Posting' }),
  github: 'GitHub',
  portfolio: localized({ ko: '포트폴리오', en: 'Portfolio' }),
  blog: localized({ ko: '블로그', en: 'Blog' }),
  other: localized({ ko: '기타', en: 'Other' }),
}


export const APPLY_SUFFIX = '에 바로 지원하기'

export const REVIEW_TITLE = localized({ ko: 'Push 프로필', en: 'Push profile' })

export const COUNT_UNIT = { items: localized<(count: number) => string>({ ko: (count) => `${count}개`, en: (count) => String(count) }), cases: localized<(count: number) => string>({ ko: (count) => `${count}건`, en: (count) => String(count) }) } as const

export const TONE_AS_IS = 'as_is'

export const TONE_COPY = { label: localized<(tone: string) => string>({ ko: (tone) => `${tone} 말투`, en: (tone) => `${tone} tone` }), asIs: localized({ ko: '그대로', en: 'As is' }) } as const

export const QS_DATA_COPY = {
  recent: localized({ ko: '최근 본 공고', en: 'Recently viewed' }),
  recentEmpty: localized({ ko: '최근 본 공고가 없어요.', en: 'No recently viewed postings.' }),
  bookmarks: localized({ ko: '북마크', en: 'Bookmarks' }),
  active: localized({ ko: '진행 중', en: 'In progress' }),
  all: localized({ ko: '전체', en: 'All' }),
  newOffer: localized({ ko: '새 제안', en: 'New offer' }),
  hub: localized({ ko: '허브 추천', en: 'Hub picks' }),
  hubEmpty: localized({ ko: '추천할 사람이 없어요.', en: 'No one to recommend.' }),
  following: localized({ ko: '팔로잉', en: 'Following' }),
  career: localized({ ko: '경력', en: 'Experience' }),
} as const

export const QS_HUB_PARTS = {
  headline: { id: 'headline', title: localized({ ko: '헤드라인', en: 'Headline' }), sub: localized({ ko: '한 줄 소개', en: 'One-line intro' }) },
  intro: { id: 'intro', title: localized({ ko: '소개', en: 'About' }), sub: localized({ ko: '3~4문장', en: '3–4 sentences' }) },
  careers: { id: 'careers', title: localized({ ko: '경력', en: 'Experience' }) },
  skills: { id: 'skills', title: localized({ ko: '기술 스택', en: 'Tech stack' }) },
} as const

export const THINKING_TEXT = localized({ ko: '생각하는 중…', en: 'Thinking…' })

export const COMPANY_QUICK_STARTS = ['fit', 'gap', 'boost', 'exp'] as const

export const LOCAL_DRAFT = 'local'

export const QS_PROMPT = {
  linkTitle: localized<(host: string) => string>({ ko: (host) => `${host} 공고 맞춤`, en: (host) => `${host} posting match` }),
  link: localized<(url: string, doc?: string) => string>({ ko: (url, doc) => `${url} 공고에 맞춰 ${withObjectParticle(doc)} 고쳐 주세요`, en: (url, doc) => `Tailor my ${doc ?? 'document'} to the posting at ${url}` }),
  matchTitle: localized({ ko: '나에게 맞는 공고', en: 'Postings for me' }),
  match: localized<(filters: string, fitOnly: boolean) => string>({
    ko: (filters, fitOnly) => `${filters} 조건으로 공고를 찾아 주세요${fitOnly ? '. 적합도 7점 이상인 공고만 보여 주세요' : ''}`,
    en: (filters, fitOnly) => `Find postings matching ${filters}${fitOnly ? '. Only show postings with a fit of 7 or higher' : ''}`,
  }),
  gapTitle: localized<(company: string | undefined) => string>({ ko: (company) => `${company} 부족한 점`, en: (company) => `${company} gaps` }),
  gap: localized<(company: string | undefined, title: string | undefined) => string>({ ko: (company, title) => `${company} ${title} 공고 요건에 비해 내 프로필에서 부족한 점을 알려 주세요`, en: (company, title) => `Tell me what my profile is missing for the ${company} ${title} posting` }),
  fitTitle: localized<(company: string | undefined) => string>({ ko: (company) => `${company} 적합도`, en: (company) => `${company} fit` }),
  fit: localized<(company: string | undefined, title: string | undefined) => string>({ ko: (company, title) => `${company} ${title} 공고와 내 프로필을 비교해서 적합도와 부족한 점을 알려 주세요`, en: (company, title) => `Compare the ${company} ${title} posting with my profile and tell me my fit and gaps` }),
  boostTitle: localized<(company: string | undefined) => string>({ ko: (company) => `${company} 점수 올리기`, en: (company) => `${company} score boost` }),
  boost: localized<(company: string | undefined, title: string | undefined, doc: string) => string>({ ko: (company, title, doc) => `${company} ${title} 공고에 맞춰 ${doc} 점수를 올려 주세요`, en: (company, title, doc) => `Raise the score of my ${doc} for the ${company} ${title} posting` }),
  deadlineTitle: localized({ ko: '마감 임박 공고 정리', en: 'Sum up closing postings' }),
  deadlineAsk: localized({ ko: '북마크한 공고 중 일주일 안에 마감되는 공고와 준비할 일을 알려 주세요', en: 'Tell me which bookmarked postings close within a week and what to prepare' }),
  statusTitle: localized({ ko: '지원 현황 정리', en: 'Sum up applications' }),
  status: localized<(companies: string) => string>({ ko: (companies) => `${companies} 지원 현황을 정리하고 다음에 할 일을 알려 주세요`, en: (companies) => `Sum up my applications to ${companies} and tell me what to do next` }),
  hubTitle: localized({ ko: '허브 프로필 다듬기', en: 'Polish hub profile' }),
  hub: localized<(parts: string) => string>({ ko: (parts) => `허브 프로필의 ${withObjectParticle(parts)} 다듬어 주세요`, en: (parts) => `Polish these parts of my hub profile: ${parts}` }),
  expTitle: localized<(topic: string) => string>({ ko: (topic) => `${topic} 프로젝트`, en: (topic) => `${topic} project` }),
  exp: localized<(topic: string) => string>({ ko: (topic) => `${topic}을 보여 줄 작은 프로젝트를 기획해 주세요`, en: (topic) => `Plan a small project that shows ${topic}` }),
  replyTitle: localized<(name: string | undefined) => string>({ ko: (name) => `${name} 님 제안 답장`, en: (name) => `Reply to ${name}’s offer` }),
  reply: localized<(name: string | undefined, offer: string | undefined) => string>({ ko: (name, offer) => `${name} 님의 제안 “${offer}”에 보낼 답장 초안을 써 주세요`, en: (name, offer) => `Draft a reply to ${name}’s offer “${offer}”` }),
  coffeeTitle: localized<(name: string | undefined) => string>({ ko: (name) => `${name} 님께 커피챗`, en: (name) => `Coffee chat with ${name}` }),
  coffee: localized<(name: string | undefined) => string>({ ko: (name) => `${name} 님에게 보낼 커피챗 제안 글을 써 주세요`, en: (name) => `Write a coffee chat request to ${name}` }),
  post: localized<(topic: string) => string>({ ko: (topic) => `“${topic}” 커리어 글 초안을 써 주세요`, en: (topic) => `Draft a career post about “${topic}”` }),
} as const

export const QUEUED_STATUS_TEXT = '대기 중'

export const QUEUE_STATUS_PREFIX = '순서를 기다리는 중'

export const QUEUE_AHEAD_PATTERN = /앞에 작업 (\d+)개/

export const QUEUE_AHEAD_COPY = localized<(status: string, ahead: number) => string>({ ko: (status, ahead) => `${status} · 앞에 작업 ${ahead}개`, en: (status, ahead) => `${status} · ${ahead} ahead` })



export const BOT_GREETS: Readonly<Record<BotKind, boolean>> = { push: false, company: true }

const COMPOSER_AREA_GAP = spacing[2]

const CHIP_GAP_ABOVE_BOX = 8

export const quickStartShadowRoom = 16

export const quickStartMarginBottom = CHIP_GAP_ABOVE_BOX - COMPOSER_AREA_GAP - quickStartShadowRoom

export const creditBannerMarginBottom = 7

export const mentionListMarginBottom = CHIP_GAP_ABOVE_BOX - COMPOSER_AREA_GAP

export const MARK_METRICS = { ascentEm: 1.16, descentEm: 0.288, lineSlop: 0.5 } as const

export const MARK_RADIUS = 4

export const MENTION_LIST = { reserve: 56 + 8 + 97, minHeight: 160 } as const



export const MINUTES_PER = { hour: 60, day: 60 * 24 } as const

export const PUSH_MASCOT_COLOR: MascotColor = 'push'

export const A2UI_RESULT_ACTIONS: readonly A2uiResultActionId[] = ['apply', 'convert', 'view', 'retry_save']

export const QS_ACTIVE_STAGES: ReadonlySet<string> = new Set(['APPLIED', 'SCREENING', 'INTERVIEW', 'OFFER'])

export const QS_PRESELECT_STAGES: ReadonlySet<string> = new Set(['APPLIED', 'SCREENING', 'INTERVIEW'])

export const BYTES_PER_MB = 1_000_000

export const SIZE_UNIT_MB = 'MB'

export const QS_NEEDS: Readonly<Record<string, (keyof QsSources)[]>> = {
  link: ['doc'],
  gap: ['bookmarks', 'recent', 'doc'],
  fit: ['bookmarks', 'recent', 'doc'],
  boost: ['bookmarks', 'doc'],
  status: ['applications'],
  calendar: [],
  hub: ['doc', 'profile'],
  reply: ['offers'],
  coffee: ['follows', 'recommended'],
}

export const QS_OPTIONAL: ReadonlySet<string> = new Set(['hub'])

export const QS_DOC_SOURCE: keyof QsSources = 'doc'

export const BUBBLE_GAP = 18

export const THREAD_GAPS = { keyboard: spacing[2], idle: spacing[4] } as const

export const CELL = { padRight: 14, padY: 6, line: 20, body: 14, head: 13 }

export const CELL_TRACKING = -0.02

export const COMPOSER_ROW: ComposerLayout = { box: false, wrapLength: 0 }

export const STORED_THINKING: ReadonlySet<string> = new Set(STATUS_COPY.storedThinking)

export const ARTIFACT_FALLBACK_NAME = 'artifact'

export const DOCUMENT_NOT_FINALIZED_CODE = 'DOCUMENT_NOT_FINALIZED'

export const A2UI_DEFAULT_VERSION = 'v0.9.1'

export const A2UI_COMPONENT = { choice: 'PushChoice', document: 'PushDocument', diff: 'PushDiff' } as const

export const PROFILE_UPDATE_TOOL = 'update_my_profile'

export const QUICK_START_SOURCE_QUERY = { limit: QUICK_START_SOURCE_LIMIT } as const

export const URL_SCHEME_PATTERN = /^[a-z][a-z\d+.-]*:/i

export const LEADING_SLASHES = /^\/+/

export const TRAILING_SLASHES = /\/+$/

export const HTTPS_PROTOCOL = 'https:'

export const NON_BOT_INTENTS: ReadonlySet<ChatIntent> = new Set(['posting', 'review', 'interview', 'general'])

export const TRANSITION_END_EVENT = 'transitionEnd'

export const HIDDEN_HEADER = { headerShown: false } as const

export const COMPOSER_PILL_HEIGHT = COMPOSER_GEOMETRY.row + COMPOSER_GEOMETRY.pillPad * 2

export const BULLET_LEAD = BULLET.indent + BULLET.dot + BULLET.gap

export const CONSENT_COPY = { title: CONSENT_TITLE, body: CONSENT_BODY, agree: CONSENT_AGREE } as const

export const MARK_PAD_EM = 0.224

export const A2UI_THEME_COLORS = [
  'bg', 'bg2', 'card', 'fill', 'fill2', 'line', 't1', 't2', 't3', 'ac', 'acSoft', 'acText',
  'green', 'greenSoft', 'red', 'redSoft', 'orange', 'orangeSoft', 'onFill',
] as const satisfies readonly (keyof Colors)[]

export const A2UI_STRICT_THEME = process.env.NODE_ENV !== 'production'

export const SHARED_FILE_KINDS: readonly SharedFileKind[] = ['sourceId', 'profile', 'documentId']

export const QS_ROW_PARTS: Readonly<Record<string, QsRowParts>> = {
  status: { leadPick: true, trailBadge: true },
  reply: { inlineBadge: true, meta: true, sendsOnPress: true },
  pick: { trailPick: true, logoSub: true },
}

export const QS_ROW_NO_PARTS: QsRowParts = {}

export const REVIEW_UNIT = '(?:ms|%|배|건|명|원|초|분|시간|개월|일|년|회|만|억)'
export const REVIEW_DATE_RANGE = /^(.*?)[\s·|]*(\d{4}\.\d{2}\s*[–-]\s*(?:현재|\d{4}\.\d{2}))$/

export const ACCOUNT_PAGE_LAYOUT = { nameMarginTop: 6, firstGroupMarginTop: 14 } as const

export const ACCOUNT_ROW_LAYOUT = { chevIconSize: 16, rowMinHeight: 56 } as const

export const BOT_CHAT_THREAD_LAYOUT = { headerZIndex: 3 } as const

export const BUBBLES_LAYOUT = { pdfIconSize: 16, bubblePaddingVertical: 11, bubblePaddingHorizontal: 15, chipTextLineHeight: 23, chipGap: 6, chipPaddingHorizontal: 10 } as const

export const COMPOSER_ATTACHMENT_LAYOUT = { xIconSize: 14, attachmentHeight: 40, attachmentPaddingLeft: 14, attachmentPaddingRight: 10, attachmentClearWidth: 28, attachmentClearHeight: 28, attachmentClearBorderRadius: 14 } as const

export const COMPOSER_SEND_LAYOUT = { upIconSize: 18 } as const

export const COMPOSER_STOP_LAYOUT = { pressedScale: 0.92, stopWidth: 11, stopHeight: 11, stopBorderRadius: 3 } as const

export const COMPOSER_TOOL_LAYOUT = { iconSize: 20 } as const

export const BOT_LINK_LAYOUT = { smallFontSize: 14, smallLineHeight: 20 } as const

export const BOT_SOURCES_LAYOUT = { smallFontSize: 14, smallLineHeight: 20, sourcesColumnGap: 10, sourcesRowGap: 6 } as const

export const BOT_SUB_LAYOUT = { smallFontSize: 14, smallLineHeight: 20 } as const

export const BUBBLE_LAYOUT = { defaultGap: 6, bubblePaddingVertical: 11 } as const

export const BULLET_LIST_LAYOUT = { bulletsGap: 2, bulletDotMarginTop: 10 } as const

export const DETAIL_LAYOUT = { textFontSize: 14, textLineHeight: 20 } as const

export const FILE_CARD_LAYOUT = { surfacePadding: 14, trackHeight: 6, trackBorderRadius: 3 } as const

export const MD_TABLE_LAYOUT = { tableMarginVertical: 2 } as const

export const NUMBERED_LIST_LAYOUT = { numberedGap: 2, numberedMarginTop: 2 } as const

export const PROFILE_UNDO_LAYOUT = { pressableHitSlop: 10 } as const

export const QUEUED_LAYOUT = { clockIconSize: 16, smallFontSize: 14, smallLineHeight: 20, queuedGap: 6, queuedBorderRadius: 14 } as const

export const SHARE_BUTTON_LAYOUT = { shareIconSize: 20, shareWidth: 44, shareHeight: 44 } as const

export const USER_LAYOUT = { textLineHeight: 23, textXlFontSize: 21, textXlLineHeight: 30 } as const

export const CHAT_GROUP_TITLE_LAYOUT = { titlePaddingTop: 22 } as const

export const CREDIT_BANNER_LAYOUT = { alertIconSize: 20, bannerGap: 10, bannerPaddingVertical: 10, bannerPaddingLeft: 14, bannerPaddingRight: 10, bannerBorderRadius: 18, messageFontSize: 14, messageLineHeight: 20, actionHeight: 36, actionPaddingHorizontal: 14, actionBorderRadius: 18, actionLabelFontSize: 14 } as const

export const FIND_BAR_LAYOUT = { searchIconSize: 18, stepIconSize: 20, fieldHeight: 44, fieldPaddingHorizontal: 14, inputHeight: 44, glassHeight: 44 } as const

export const HEADER_LAMP_LAYOUT = { ringTop: -5, ringRight: -5, ringWidth: 15, ringHeight: 15, lampWidth: 11, lampHeight: 11, lampShadowRadius: 4 } as const

export const NEW_MESSAGES_PILL_LAYOUT = { downIconSize: 18, wrapZIndex: 4, pillHeight: 40, contentGap: 6, labelFontSize: 14 } as const

export const MEMORY_ROW_LAYOUT = { rowMinHeight: 56 } as const

export const MENTION_POPOVER_LAYOUT = { cardRadiusIos: 26, emptyPadding: 10, groupPaddingTop: 9, groupPaddingHorizontal: 10, groupPaddingBottom: 5 } as const

export const MENTION_ROW_LAYOUT = { itemPadding: 10, lineLineHeight: 21 } as const

export const NOTE_LAYOUT = { noteLineHeight: 17 } as const

export const PAGE_MODAL_FOOTER_LAYOUT = { footerPaddingTop: 14 } as const

export const PAGE_MODAL_HEADER_LAYOUT = { rightMinWidth: 44, rightSpacerMinWidth: 52, rightSpacerHeight: 52 } as const

export const PICK_LAYOUT = { checkIconSize: 13, squareWidth: 22, squareHeight: 22, squareBorderRadius: 7, squareBorderWidth: 2, roundWidth: 22, roundHeight: 22, roundBorderRadius: 11, roundBorderWidth: 2, roundOnBorderWidth: 7 } as const

export const PLAN_PAGE_LAYOUT = { headerPaddingTop: 10 } as const

export const LINK_ROW_LAYOUT = { chevIconSize: 18, linkMinHeight: 56 } as const

export const PLAN_CARD_LAYOUT = { checkIconSize: 14 } as const

export const QUICK_START_ROW_LAYOUT = { icon3DSize: 30, chipHeight: 52 } as const

export const ADD_CHIP_LAYOUT = { plusIconSize: 14, addChipMinHeight: 34, addChipPaddingHorizontal: 14, addLabelFontSize: 14 } as const

export const CALENDAR_EVENT_LAYOUT = { eventMinHeight: 52, dayWidth: 40, stripeWidth: 3, stripeBorderRadius: 2 } as const

export const CALENDAR_TASK_LAYOUT = { taskHeight: 48 } as const

export const QS_DOC_ROW_LAYOUT = { docRowMinHeight: 48 } as const

export const LINK_FIELD_LAYOUT = { linkIconSize: 18, linkFieldMinHeight: 54 } as const

export const LINK_INPUT_LAYOUT = { copyIconSize: 18 } as const

export const PICKER_ROW_LAYOUT = { chevIconSize: 18 } as const

export const REVIEW_CHANGED_LAYOUT = { changedPaddingVertical: 3, pullMarginTop: -2, barWidth: 3, signFontSize: 14, signLineHeight: 21, signLeft: 9, signTop: 3 } as const

export const REVIEW_FOOTER_LAYOUT = { buttonMinHeight: 52, buttonBorderRadius: 26 } as const

export const REVIEW_PARTS_LAYOUT = { bodyFontSize: 14, bodyLineHeight: 21 } as const

export const REVIEW_PLAIN_LAYOUT = { bodyFontSize: 14, bodyLineHeight: 21, titleFontSize: 22, headlineMarginTop: -2, plainPaddingVertical: 2 } as const

export const REVIEW_SHEET_LAYOUT = { sheetFadeAbove: 56, cardPaddingBottom: 60, cardPaddingHorizontal: 18, cardBorderRadius: 14 } as const

export const STATUS_LINE_ROW_LAYOUT = { rowGap: 10, rowMinHeight: 40 } as const

export const USAGE_PAGE_LAYOUT = { cardPaddingVertical: 18, cardGap: 10, percentFontSize: 34, percentLineHeight: 40, trackHeight: 6, trackBorderRadius: 3, fillHeight: 6, fillBorderRadius: 3, rowMinHeight: 56 } as const

export const PAGE_MODAL_LAYOUT = { pageTopGap: 6 } as const

export const HEX_ALPHA_CLEAR = '00'

export const PERCENT_MAX = 100

export const TIME_UNIT = { msPerSecond: 1000, secondsPerMinute: 60 } as const

export const COMPOSER_ATTACHMENT_SHADOW = (line: string) => `0 0 0 1px ${line}, 0 4px 14px rgba(0,0,0,.06)`

export const HEADER_LAMP_GLOW = (color: string) => `0 0 8px ${color}`

export const REVIEW_MARK = { section: '## ', title: '# ' } as const

export const RICH_BOLD_MARK = '**'

export const RICH_PART = /(\*\*.+?\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g

export const RICH_LINK = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/

export const BOT_TEXT_LINE = {
  LIST_LINE: /^\s*[-*]\s+(.*\S)\s*$/,
  BULLET_LINE: /^\s*•\s+(.*\S)\s*$/,
  LINK_LINE: /^\[([^\]]+)\]\((\/[^)\s]*)\)(.*)$/,
  ORDERED_LINE: /^\s*\d+[.)]\s+(.*\S)\s*$/,
  HEADING_LINE: /^(#{1,6})\s+(.*\S)\s*$/,
  SUB_LINE: /^>\s+(.*\S)\s*$/,
  TABLE_LINE: /^\s*\|.*\|\s*$/,
  TABLE_RULE: /^\s*\|(\s*:?-{3,}:?\s*\|)+\s*$/,
} as const

export const BOT_TEXT_TABLE_BODY_OFFSET = 2

export const BOT_TEXT_HEADING = { minorFrom: 3, major: 1, minor: 2 } as const

export const CHAT_ACTION_ICONS = { more: 'more', menu: 'menu', older: 'chev-up', newer: 'down', close: 'x', back: 'back' } as const

export const SURFACE_MODEL_PATH = { open: '/open', picked: '/picked' } as const
