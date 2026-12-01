import type { PostingSort, SectionKind } from './types'
import type { FilterKey } from './utils'

export { CAREER_YEARS, EMPLOYMENT_TYPES, JOB_CATEGORIES } from '@push/api-client'

export const POSTING_PAGE_LIMIT = 20
export const CARD_RADIUS = 20
export const GRID_SKELETON_CARDS = 4
export const JOBS_EMPTY_LINES = ['조건에 맞는 공고가 없어요.', '필터를 줄여 보세요.'] as const
export const RESET_FILTERS_LABEL = '필터 초기화'

export const FILTER_KEYS: FilterKey[] = ['category', 'skills', 'careerYears', 'location', 'employmentType']

export const LONG_FILTER_KINDS: FilterKey[] = ['skills', 'location']
export const CHIP_FILTER_KINDS: FilterKey[] = ['category', 'careerYears', 'employmentType']

export const POSTING_SORTS: { key: PostingSort; label: string }[] = [
  { key: 'latest', label: '최신순' },
  { key: 'deadline', label: '마감 임박순' },
  { key: 'popular', label: '인기순' },
]

export const FILTER_TITLES: Record<FilterKey, string> = {
  category: '직군',
  skills: '기술 스택',
  careerYears: '경력',
  location: '지역',
  employmentType: '고용형태',
}

export const POPULAR_SKILL_COUNT = 5

export const SKILL_CATALOG = [
  'Java', 'Kotlin', 'Spring Boot', 'JPA', 'MySQL', 'PostgreSQL', 'Redis', 'Kafka', 'AWS', 'Kubernetes', 'Docker',
  'Go', 'gRPC', 'Node.js', 'TypeScript', 'JavaScript', 'React', 'Vue', 'Next.js', 'Swift', 'SwiftUI', 'Android',
  'Python', 'PyTorch', 'SQL', 'C++', 'Figma',
]

export const SECTIONS: Record<SectionKind, { title: string; description: string }> = {
  latest: { title: '새로 올라온 공고', description: '최근에 올라온 공고부터 보여드려요' },
  deadline: { title: '마감 임박 공고', description: '일주일 안에 마감되는 공고예요' },
  popular: { title: '이번 주 많이 본 공고', description: '이번 주에 사람들이 많이 본 공고예요' },
}

export const APPLY_DOC_LIMIT = 100

export const CONTACT_TITLE = '연락받을 정보를 확인해 주세요'
export const CONTACT_PHONE = '휴대폰 번호'
export const CONTACT_EMAIL = '이메일'
export const CONTACT_SEND = '인증번호 받기'
export const CONTACT_RESEND = '인증번호 다시 받기'
export const CONTACT_CODE = '인증번호 6자리'
export const CONTACT_CONFIRM = '확인'
export const CONTACT_DONE = '인증했어요'
export const CONTACT_CODE_SENT = '인증번호를 보냈어요'
export const CONTACT_LOGIN_EMAIL = '로그인한 이메일'
export const CONTACT_CHANGE = '변경하기'
export const CONTACT_FIELD_HEIGHT = 52
export const CONTACT_CONTINUE = '지원 계속하기'
export const CONTACT_TAKEN_TITLE = '이 번호로 가입한 다른 계정이 있어요'
export const CONTACT_TAKEN_BODY = '그 계정의 서류와 파일을 지금 계정으로 옮기고 번호를 연결할까요? 그 계정은 탈퇴돼요.'
export const CONTACT_TAKEN_MOVE = '옮기고 연결하기'
export const CONTACT_TAKEN_PHONE_BODY = '번호를 지금 계정에 연결할까요? 그 계정의 서류와 파일은 옮기지 않아요.'
export const CONTACT_TAKEN_PHONE_MOVE = '번호만 연결하기'
export const CONTACT_TAKEN_CLOSE = '닫기'
export const CONTACT_CODE_INVALID = '인증번호가 맞지 않아요'
export const CONTACT_CODE_EXPIRED = '인증번호 시간이 지났어요. 다시 받아 주세요'
export const CONTACT_TRY_AGAIN = '잠시 후 다시 시도해 주세요.'
export const contactMailSent = (email: string) => `${email}로 인증번호를 보냈어요`
export const contactCooldown = (sec: number) => `${sec}초 뒤에 다시 받을 수 있어요`
