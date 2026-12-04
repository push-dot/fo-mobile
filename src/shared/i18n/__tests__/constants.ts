export const SRC_ROOT = new URL('../../../', import.meta.url)

export const SKIPPED_DIRS = ['__tests__', 'mock', 'dev']

export const KOREAN_ON_PURPOSE = [
  'jobs/constants.ts SIDOS',
  'jobs/constants.ts REMOTE_SIDO',
  'jobs/constants.ts SKILL_CATALOG',
  'my/constants.ts SKILL_CATALOG',
  'my/constants.ts HUB_SECTION_ALIASES',
  'my/constants.ts LANGS',
  'my/constants.ts SETTINGS_PICKS.locale',
  'chat/constants.ts REVIEW_UNIT',
  'chat/constants.ts QUEUED_STATUS_TEXT',
  'chat/constants.ts QUEUE_STATUS_PREFIX',
  'chat/constants.ts APPLY_SUFFIX',
  'chat/constants.ts STATUS_COPY.storedThinking',
  'utils/constants.ts HANGUL_RANGE',
  'utils/constants.ts OBJECT_PARTICLES',
  'auth/constants.ts APP_LEGAL_DOCUMENTS',
  'auth/constants.ts TERM_DOCUMENTS',
  'my/constants.ts BUSINESS_LINES',
]

export const HANGUL = /[가-힣]/

export const SAMPLE_ARGS = [1, 2, 3]

export const SAMPLE_DATE = new Date(2026, 2, 4, 21, 5)

export const KO_SCREEN = { settings: '설정', general: '일반', logout: '로그아웃', home: '홈', monthDay: '3월 4일', clock: '오후 9:05' }

export const EN_SCREEN = { settings: 'Settings', general: 'General', logout: 'Sign out', home: 'Home', monthDay: 'Mar 4', clock: '9:05 PM' }

export const PLATFORM_THEME = { tabBarHeight: 0, safeBottom: 0 }

export const FRAGMENT = /^$|^\s|\s$|^[:.,;?]/

export const ENGLISH_SUFFIXES = ['my/constants.ts COPY_SUFFIX', 'notifications/constants.ts UNREAD_PREFIX', 'auth/constants.ts OTP_SENT_PARTS.1']

export const SAMPLE_NOW = new Date(2026, 2, 6, 10, 0)

export const REGIONS = ['서울', '부산']

export const EN_SENTENCES = {
  botDeadline: 'Closes Mar 4',
  botDelete: 'Delete Toss Bot?',
  botAllowed: 'Allowed Mar 4',
  botColor: 'Color 3',
  botCompanies: 'Companies 3',
  scheduleWeekly: 'Every Mon at 9 PM',
  scheduleDaily: 'Daily at 9 AM',
  scheduleCount: '4',
  account: 'Account · Kim, PRO',
  searchChats: 'Chats 5',
  limitTitle: 'You can create up to 3 Bots',
  limitBody: 'You’re using all 3 Bots on your plan.',
  postingMeta: 'Closes Mar 4 · 3–5 yrs experience · Seoul',
  askPlaceholder: 'Ask Toss Bot',
  companyGreeting: 'Hi, I’m Toss Bot. I’ll prepare your documents for the Backend Engineer posting. Where should we start?',
  threadGreeting: 'Hi, I’m Toss Bot. I’ll prepare your documents for this company’s Backend Engineer posting.',
  chipPlaceholder: 'What should I do with this document?',
  usageLine: '42% used this month',
  tenure: '4 yrs',
  refill: 'Refills on Mar 4.',
  mentionEmpty: 'Nothing matches “abc”',
  newMessages: '2 new messages',
  apply: 'Apply to Toss now',
  botProfile: 'View Toss Bot profile',
  queueBusy: 'We’re getting a lot of requests. Please send it again in 30s.',
  billingLocked: 'We’re updating your billing info. Please send it again in 30s.',
  deleteBot: 'Delete Toss Bot?',
  elapsed: '1m 15s',
  creditRefill: 'Refills on Mar 4',
  quickLink: 'Tailor my Resume to the posting at https://toss.im/job',
  quickMatch: 'Find postings matching Seoul · Kafka. Only show postings with a fit of 7 or higher',
  quickGap: 'Tell me what my profile is missing for the Toss Backend Engineer posting',
  quickBoost: 'Raise the score of my Resume for the Toss Backend Engineer posting',
  quickHub: 'Polish these parts of my hub profile: About',
  quickReply: 'Draft a reply to Kim’s offer “Coffee?”',
  quickCoffee: 'Write a coffee chat request to Kim',
  quickPost: 'Draft a career post about “Career change”',
  statusAction: 'Sum up 2',
  weekCount: '3 this week',
  memoryCount: '2',
  addMaterials: 'Add 2',
  tone: 'Friendly tone',
  materialsEmpty: 'No materials match ‘abc’',
  materialDeadline: 'Closes Mar 8 (D-2)',
  blockedRow: 'Blocked people (3)',
  offers: '3 offers received',
  dayCell: 'Mar 4, 2 events',
  followSeeAll: 'See all 12 ›',
  declineBody: 'Tell Kim you’re politely declining this offer.',
  replyPlaceholder: 'Write your reply to Kim.',
  hideFrom: 'Hide from people at Toss',
  toneRow: 'Tone: Friendly',
  dayTitle: 'Wed, Mar 4',
  mailSent: 'We sent a code to a@b.c',
  cooldown: 'You can request again in 30s',
  moved: 'Moved 2 documents and 1 file',
  regionChip: 'Seoul +1',
  showPostings: 'Show 1,234 postings',
  postingsCount: '1 posting',
  showProfiles: 'Show 12 profiles',
  hubCareer: 'Engineering · 4 yrs',
  marketing: 'On Mar 4, 2026, you chose to receive Push offers and event notifications',
  bell: '3 unread notifications',
  countdown: 'You can request again in 1:30',
  rank: 'No. 1 React',
  comments: '1 comment',
  views: 'All · Just now · 12 views',
  otherYear: 'Feb 2, 2025',
}
