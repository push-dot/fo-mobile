import { LEGAL_OPERATOR, LEGAL_VERSION, legalDocuments } from '@push/shared'
import type { LabeledOption, LegalTab } from './types'

export const AUTH_REDIRECT_URI = 'push://auth/callback'
export const GOOGLE = `<svg viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" fill="#4285F4"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" fill="#34A853"/><path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2Z" fill="#FBBC05"/><path d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4.1 5.6-4.1Z" fill="#EA4335"/></svg>`
export const GITHUB = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>`
export const APPLE = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c.7-1 1-2 1-2.1-.1 0-1.9-.7-1.9-2.9zM14.5 6.2c.6-.8 1.1-1.9.9-3-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.3z"/></svg>`

export const PROVIDER_LABEL = { google: 'Google', apple: 'Apple', github: 'GitHub' } as const
export const FAILURE_BODY = '잠시 후 다시 시도해 주세요.'

export const GOOGLE_START = 'Google로 시작하기'
export const APPLE_START = 'Apple로 시작하기'
export const GITHUB_START = 'GitHub로 시작하기'
export const PHONE_START = '휴대폰 번호로 시작하기'
export const LOGO_LABEL = 'Push 로고'
export const LOGO_SIZE = 148
export const LOGO_TOP = 132
export const LOGO_SIZE_COMPACT = 104
export const LOGO_TOP_COMPACT = 48
export const COMPACT_HEIGHT = 700

export const FIELD_RADIUS = 20
export const OTP_LENGTH = 6
export const COUNTRY_CODE = '+82'
export const COUNTRY_CODE_LABEL = '국가번호 +82'

export const PHONE_TITLE = '휴대폰 번호를 입력해 주세요'
export const PHONE_BODY = '지원 결과와 면접 일정을 알려 드릴 번호예요.\n다른 사람에게는 보이지 않아요.'
export const SEND_CODE = '인증번호 받기'
export const OTP_TITLE = '인증번호를 입력해 주세요'
export const OTP_SENT_SUFFIX = '로 6자리 번호를 보냈어요.'
export const CHANGE_NUMBER = '번호 바꾸기'
export const CONFIRM = '확인'
export const OTP_INVALID = '인증번호가 맞지 않아요. 다시 확인해 주세요.'
export const OTP_EXPIRED = '인증번호가 만료됐어요. 새 번호를 받아 주세요.'
export const RESEND_CODE = '인증번호 다시 받기'
export const TOO_MANY_TITLE = '인증번호를 5번 잘못 입력했어요'
export const TOO_MANY_BODY = '새 인증번호를 받아 다시 입력해 주세요.'
export const TERMS_TITLE = '서비스 이용에 동의해 주세요'
export const TERMS_BODY = '필수 항목에 동의하면 시작할 수 있어요.'
export const TERMS_ALL = '전체 동의'
export const TERMS_REQUIRED = '필수'
export const TERMS_OPTIONAL = '선택'
export const TERMS_START = '동의하고 시작하기'
export const TERMS_VERSION = LEGAL_VERSION
export const PHONE_UNAVAILABLE = '지금은 인증번호를 보낼 수 없어요. 잠시 후 다시 시도해 주세요.'
export const PHONE_TAKEN = '이 번호로 로그인할 수 없어요. 다른 번호로 시도해 주세요.'
export const PENDING_EXPIRED = '로그인 시간이 지났어요. 다시 로그인해 주세요.'
export const TRY_AGAIN = '잠시 후 다시 시도해 주세요.'

export const TERM_ROWS = [
  { id: 'age14', label: '만 14세 이상이에요', required: true },
  { id: 'serviceTerms', label: '서비스 이용약관', required: true },
  { id: 'privacy', label: '개인정보 수집·이용', required: true },
  { id: 'marketing', label: '혜택·이벤트 알림 받기', required: false },
] as const

export const TERMS_AGREE = '동의하기'
export const TERMS_DETAIL_SUFFIX = '자세히 보기'

export const APP_LEGAL_DOCUMENTS = legalDocuments(LEGAL_OPERATOR, 'app')

export const TERM_DOCUMENTS = {
  serviceTerms: APP_LEGAL_DOCUMENTS.termsOfService,
  privacy: APP_LEGAL_DOCUMENTS.privacyConsent,
  marketing: APP_LEGAL_DOCUMENTS.marketingConsent,
  privacyPolicy: APP_LEGAL_DOCUMENTS.privacyPolicy,
}

export const TERMS_PRIVACY_POLICY = '개인정보 처리방침 보기'

export const LEGAL_TABS: LabeledOption<LegalTab>[] = [
  { key: 'termsOfService', label: '서비스 이용약관' },
  { key: 'privacyPolicy', label: '개인정보 처리방침' },
]

export const LEGAL_TITLE = '약관 및 정책'

export const COOLDOWN_FALLBACK_SEC = 168
export const SECOND_MS = 1000
export const COUNTDOWN_SUFFIX = ' 후에 다시 받을 수 있어요'
export const LOGIN_FAILED_SUFFIX = ' 로그인에 실패했어요'
export const NATIONAL_DIGITS = 11
export const KOREAN_MOBILE = /^01[016789]\d{7,8}$/
export const NON_DIGIT = /\D/g
export const OAUTH_CODE_PARAM = 'code'

export const CLOSE = '닫기'
export const SIGN_IN_TITLE = 'AI와 함께 하는 커리어,\nPush에서 시작하기'
export const DEV_TOKEN_LABEL = '개발 토큰으로 들어가기'
export const DEV_USER = { id: 'dev', displayName: '개발자', locale: 'ko' } as const
export const OTP_INPUT_LABEL = '인증번호'
export const PHONE_INPUT_LABEL = '휴대폰 번호'
export const PHONE_PLACEHOLDER = '010-1234-5678'
export const PHONE_INPUT_MAX = 13
export const OPERATOR_PREFIX = ' · 운영자 '
export const OPERATOR_DOCUMENTS: readonly string[] = ['termsOfService', 'privacyPolicy']
export const ORDERED_BULLET = '•'

export const PHONE_ROUTE = '/phone'
export const VERIFY_PHONE_ROUTE = '/verify-phone'
export const SIGNUP_TERMS_ROUTE = '/signup-terms'
export const SIGN_IN_ROUTE = '/sign-in'
export const SIGNUP_TERMS_VIEW_ROUTE = '/terms-view'
export const APP_TERMS_VIEW_ROUTE = '/(app)/(stack)/terms-view'
export const RECONSENT_TERMS_ROUTE = '/(app)/(stack)/reconsent-terms'
export const PRIVACY_POLICY_TERM = 'privacyPolicy'

export const SIGN_IN_LAYOUT = { heroPadding: 28, logoGap: 10, actionsSide: 20, actionsBottom: 24, phoneHeight: 44, titleSize: 24, titleLine: 33 } as const
export const TERMS_VIEW_CLEARANCE = 120
export const OTP_BOX = { height: 60, caretWidth: 2, caretHeight: 24, digitSize: 24, digitLine: 30 } as const
export const FIELD_HEIGHT = 56
export const FIELD_GAP = 28
export const STATUS_TIGHT = 10
export const BLOCKED_OPACITY = 0.5
export const PROVIDER_BUTTON = { height: 56, logo: 20, paddingLeft: 96, gap: 10, pressedScale: 0.97, disabledOpacity: 0.45 } as const
export const TERM_CHECK = { row: 24, all: 26, icon: 14, radius: 8, chevron: 44, chevronIcon: 18, minHeight: 48, linkHeight: 44 } as const
export const LEGAL_LAYOUT = { titleGap: 6, titleSize: 24, titleLine: 32, markerWidth: 28, markerGap: 13, markerOverhang: 20, rowPadding: 14, listGap: 10, cardLine: 21 } as const
export const COUNTRY_PREFIX = /^\+82/
export const OTP_NOTICE = { invalid: OTP_INVALID, expired: OTP_EXPIRED } as const

export const OTP_BOXES_LAYOUT = { boxBorderWidth: 2 }

export const OTP_CELLS_LAYOUT = { inputOpacity: 0.02 }

export const PHONE_FIELD_LAYOUT = {
  downIconSize: 16,
  fieldPaddingHorizontal: 14,
  fieldBorderWidth: 2,
  inputFontSize: 19,
  inputLetterSpacing: 0.4,
}

export const TERM_CHECKBOX_LAYOUT = { boxEmptyBorderWidth: 2 }

export const TERMS_CONSENT_FORM_LAYOUT = { titleFontSize: 24, titleLineHeight: 32 }

export const PHONE_FORMAT = { headDigits: 3, midEnd: 7 }

export const OTP_TIMER = { secondsPerMinute: 60, secondsWidth: 2 }
