import type { Settings, Tone } from '@push/api-client'
import { LEGAL_OPERATOR, businessLines } from '@push/shared'
import { TOAST_MS } from '@/shared/components/constants'
import { THEME_CHOICES } from '../../theme/mode'
import type { CalendarEventType } from './types'

export { CAREER_STATUSES, EMPLOYMENT_TYPES, JOB_CATEGORIES, POST_CATEGORIES } from '@push/api-client'
export { DAY, HOUR, MIN } from '../../shared/utility/time-ago/time-ago'
export const ACTIVITY_LIST_PAD = 40
export const SHEET_SWAP_MS = 400
export const UNDO_MS = TOAST_MS.action
export const PUSH_CARD_WIDTH = 242
export const NEXT_EVENT_DAYS = 90
export const FOLLOW_PREVIEW = 5
export const POST_PREVIEW = 4

export const AVATAR_TEXT: Record<number, number> = { 36: 13, 44: 14, 48: 15, 56: 18, 64: 20, 84: 26 }

export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export const EVENT_TYPES: { key: CalendarEventType; label: string }[] = [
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

export const TONES: { key: Tone; label: string }[] = [
  { key: 'as_is', label: '그대로' },
  { key: 'professional', label: '전문적인' },
  { key: 'confident', label: '자신감 있는' },
  { key: 'concise', label: '간결한' },
  { key: 'technical', label: '기술 중심' },
  { key: 'friendly', label: '친근한' },
]
const CONTACT: { key: Settings['contactVisibility']; label: string }[] = [
  { key: 'accepted', label: '제안 수락한 사람만' },
  { key: 'everyone', label: '모두에게' },
]
export const VISIBILITY: {
  key: Settings['careerStatusVisibility']
  label: string
  sub: (followers: number) => string
}[] = [
  { key: 'everyone', label: '모두에게', sub: () => 'Push를 쓰는 모든 사람' },
  { key: 'followers', label: '팔로워에게만', sub: (n) => `나를 팔로우한 사람 ${n}명` },
  { key: 'private', label: '나만 보기', sub: () => '허브 목록과 필터에서도 빠져요' },
]
export const LANGS: { key: Settings['locale']; label: string }[] = [
  { key: 'ko', label: '한국어' },
  { key: 'en', label: 'English' },
]
export const SETTINGS_PICKS = {
  locale: { title: '언어', items: LANGS },
  theme: { title: '테마', items: THEME_CHOICES },
  career: { title: '커리어 상태', items: VISIBILITY },
  contact: { title: '누구에게 연락처를 보여 줄까요?', items: CONTACT },
  tone: { title: 'Bot이 어떤 말투로 쓸까요?', items: TONES },
} as const satisfies Record<string, { title: string; items: readonly { key: string; label: string }[] }>
export type SettingsPickKind = keyof typeof SETTINGS_PICKS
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
