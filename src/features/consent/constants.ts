import { localized } from '@/shared/i18n'
export const CONSENT_DETAIL_LABEL = localized({ ko: '자세히 보기', en: 'View details' })
export const CONSENT_LATER_LABEL = localized({ ko: '나중에', en: 'Later' })
export const CONSENT_ROUTE = '/consent'


export const REFERENCE_CONSENT_COPY = {
  title: localized({ ko: '동의가 필요해요', en: 'Consent needed' }),
  body: localized({ ko: '내 서류를 다른 Bot이 참고 자료로 써요.', en: 'Other Bots use your documents as reference.' }),
  agree: localized({ ko: '동의하고 시작하기', en: 'Agree and start' }),
}

export const CONSENT_SAVE_FAILED_TITLE = localized({ ko: '동의를 바꾸지 못했어요', en: 'Couldn’t change consent' })
export const CONSENT_SAVE_FAILED_BODY = localized({ ko: '잠시 뒤에 다시 해 주세요.', en: 'Please try again in a moment.' })

export const MARKETING_FAILED = localized({ ko: '알림 수신 설정을 바꾸지 못했어요', en: 'Couldn’t change notification settings' })

export const MARKETING_RESULT_COPY = { year: localized({ ko: '년 ', en: '-' }), month: localized({ ko: '월 ', en: '/' }), day: localized({ ko: '일', en: '' }), lead: localized({ ko: ', Push 혜택·이벤트 알림을 ', en: ', you chose to ' }), on: localized({ ko: '받기로', en: 'receive' }), off: localized({ ko: '받지 않기로', en: 'not receive' }), tail: localized({ ko: ' 했어요', en: ' Push offers and event notifications' }) } as const

export const MARKETING_COPY = {
  label: localized({ ko: '혜택·이벤트 알림', en: 'Offers and events' }),
  sub: localized({ ko: '할인, 이벤트, 새 기능 소식을 보내 드려요', en: 'We’ll send you discounts, events, and new feature news' }),
} as const

export const CONSENT_REQUIRED_STATUS = 403
