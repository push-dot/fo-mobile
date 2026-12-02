import { spacing } from '@push/design-system'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { AddAction, EmptyCopy, LinkLabel, ListSize, ListSizeSpec, MaterialKind, MaterialSection, MaterialTab, TabOption } from './types'

export const PM8_MDET_TITLE = { fontSize: 22, lineHeight: 30, weight: '700' } as const

export const PM8_MDET_HEAD = { minHeight: 52, paddingTop: spacing[1], paddingBottom: spacing[2] } as const


export const MATERIALS_TITLE = '자료'

export const TABS: TabOption[] = [
  { key: 'all', label: '전체' },
  { key: 'doc', label: '서류' },
  { key: 'bookmark', label: '북마크' },
  { key: 'link', label: '링크' },
]

export const SECTION_LABEL: Record<MaterialSection, string> = { doc: '서류', bookmark: '북마크', link: '링크' }

export const SEARCH_PLACEHOLDER = '자료 이름, 회사, 주소로 검색'
export const SEND_LABEL = '보내기'
export const PICK_LABEL = '선택'
export const PICKED_LABEL = '선택됨'

export const ADD_LABEL: Record<AddAction, string> = { link: '링크 추가', upload: '서류 올리기', browse: '공고 둘러보기' }

export const EMPTY: Record<MaterialTab, EmptyCopy> = {
  all: {
    title: '아직 자료가 없어요',
    body: '서류를 올리거나 공고를 북마크하고, 링크를 추가하면\n여기 모여요. Bot이 만든 서류도 자동으로 들어와요.',
    action: 'upload',
  },
  doc: { title: '아직 서류가 없어요', body: '이력서나 경력기술서를 올리면 모든 Bot이\n함께 써요. Bot이 고친 서류도 여기에 저장돼요.', action: 'upload' },
  bookmark: { title: '북마크한 공고가 없어요', body: '채용공고에서 북마크하면 여기 모여요.\nBot한테 공고를 바로 보낼 수 있어요.', action: 'browse' },
  link: { title: '저장한 링크가 없어요', body: 'GitHub, 블로그, 포트폴리오 주소를 저장해\n두면 Bot이 서류를 고칠 때 참고해요.', action: 'link' },
}

export const SEARCH_EMPTY_BODY = '자료 이름, 회사 이름, 링크 주소로\n찾아요. 다른 단어로 다시 검색해 보세요.'

export const LIST_LOADING = '자료를 불러오는 중이에요'
export const LOAD_ERROR = { title: '자료를 불러오지 못했어요', body: '인터넷 연결을 확인하고 다시 시도해 주세요.', retry: '다시 시도' }

export const OPEN_LABEL: Record<MaterialKind, string> = { file: '서류로 들어가기', document: '서류로 들어가기', posting: '공고로 이동', link: '바로가기' }
export const CANCEL_LABEL = '취소'
export const DELETE_CONFIRM = '삭제'
export const DELETE_ACTION = 'delete'
export const UNDO_LABEL = '되돌리기'
export const CITED = '경력 기록에서 쓰고 있어 지울 수 없어요'
export const RESTORE_FAILED = '되돌리지 못했어요'

export const LINK_ADD = {
  title: '링크 추가',
  submit: '추가하기',
}

export const SEND_PICK_HINT = '어느 Bot한테 보낼까요?'
export const CREATE_PICK_HINT = '어느 Bot에서 만들까요?'

export const MATERIAL_KINDS: readonly MaterialKind[] = ['file', 'document', 'posting', 'link']

export const MY_LISTS = [QUERY_KEYS.me.all, QUERY_KEYS.documents, QUERY_KEYS.calendar] as const

export const MATERIALS_MODAL_ROUTE = 'materials/index'

export const CLOSE_LABEL = '닫기'
export const ADD_MATERIAL_LABEL = '자료 추가'
export const SEARCH_LABEL = '자료 검색'
export const CLEAR_SEARCH_LABEL = '검색어 지우기'
export const DETAIL_SUFFIX = ' 자세히'
export const LINK_URL_LABEL = '링크 주소'
export const LINK_URL_PLACEHOLDER = 'https://'
export const WEB_URL = /^https?:\/\/[^\s@/]+\.[^\s@]+$/

export const LINK_LABEL: Record<LinkLabel, string> = {
  job: '채용 페이지',
  github: 'GitHub',
  portfolio: '포트폴리오',
  blog: '블로그',
  linkedin: 'LinkedIn',
  other: '기타',
}
export const NOUN: Record<MaterialKind, string> = { file: '서류', document: '서류', posting: '북마크', link: '링크' }
export const SECTION_OF: Record<MaterialKind, MaterialSection> = { file: 'doc', document: 'doc', posting: 'bookmark', link: 'link' }

export const SOON_DAYS = 7
export const DAY_MS = 24 * 60 * 60_000
export const BATCHIM = { base: 0xac00, last: 11171, finals: 28 } as const
export const PROFILE_HOSTS = new Set(['github.com'])
export const LINKEDIN_HOST = /(^|\.)linkedin\.com$/

export const ROW_COPY = {
  monthSuffix: '월 ',
  daySuffix: '일',
  alwaysOpen: '상시 채용',
  deadline: '마감 ',
  dDay: '(D-',
  closeParen: ')',
  byUser: '직접 올림',
  byBot: 'Bot이 만듦',
  madeSuffix: '이 만듦',
  botMadeSuffix: ' Bot이 만듦',
  botSuffix: ' Bot',
  pushProfile: 'Push 프로필',
  posting: '공고',
  bookmark: '북마크',
  link: '링크',
  added: '추가',
  joiner: ' · ',
  pages: '쪽',
  closed: ' (마감)',
  newcomer: '신입',
  years: '년',
  yearsOrMore: '년 이상',
} as const

export const FACT_LABEL = { kind: '종류', madeAt: '만든 곳', edited: '수정', usedIn: '쓰인 대화', deadline: '마감', career: '경력', location: '위치', bookmark: '북마크', address: '주소', added: '추가' } as const

export const SEARCH_EMPTY_COPY = { open: '‘', close: '’', and: '과', andVowel: '와', tail: ' 맞는 자료가 없어요' } as const
export const DELETE_COPY = { open: '‘', close: '’', object: '을', objectVowel: '를', ask: ' 삭제할까요?', body: '30일 뒤 완전히 지워져요.', done: '를 삭제했어요', failed: '를 삭제하지 못했어요' } as const

export const LIST_SIZE: Record<ListSize, ListSizeSpec> = {
  normal: { titleLines: 1, subLines: 1, field: { height: 44, borderRadius: 22 } },
  large: { titleLines: 2, subLines: undefined, field: { height: 52, borderRadius: 26 } },
}
export const SEARCH_DOCK = { clear: 44, fade: 28, gapBelow: spacing[2], clearDot: 20 } as const
export const ITEM_SIZE = 72
export const END_REACHED_THRESHOLD = 0.5
export const KIND_CHIP = { padding: spacing[3], height: 36 }
export const KIND_GAP = 6
export const LINK_FIELD_HEIGHT = 54
export const SKELETON_LINES = [
  [170, 130],
  [140, 160],
  [190, 120],
  [120, 150],
  [160, 140],
  [150, 110],
  [180, 150],
] as const
export const MODAL_DISMISS_DEPTH = { modal: 2, page: 1 } as const
export const SEND_SLOP = { top: 7, bottom: 7 } as const
export const SEARCH_FADE = { stops: [0, 0.72, 1], start: { x: 0, y: 1 }, end: { x: 0, y: 0 } } as const

export const BOT_PICK_ROW_LAYOUT = { mascotSize: 40, chevIconSize: 18, rowPaddingVertical: 10 }

export const BOT_PICK_SHEET_LAYOUT = { listGap: 6 }

export const GROUP_TITLE_LAYOUT = { groupGap: 6, groupPaddingTop: 18, groupPaddingBottom: 6 }

export const MATERIAL_FACTS_LAYOUT = {
  cardPaddingVertical: 14,
  labelFontSize: 14,
  labelLineHeight: 20,
  valueFontSize: 14,
  valueLineHeight: 20,
}

export const MATERIAL_ITEM_LAYOUT = {
  rowMinHeight: 68,
  rowVariantsLargeFalsePaddingVertical: 10,
  textGap: 2,
  sendVariantsLargeTrueMinHeight: 44,
  sendVariantsLargeTrueBorderRadius: 22,
  sendVariantsLargeTrueMarginLeft: 56,
  sendVariantsLargeFalseMinHeight: 34,
  sendVariantsLargeFalsePaddingHorizontal: 13,
}

export const MATERIAL_NAV_ROW_LAYOUT = { chevIconSize: 16, navRowMinHeight: 56, navRowVariantsLargeFalsePaddingVertical: 10 }

export const MATERIAL_PICK_ROW_LAYOUT = {
  rowMinHeight: 68,
  rowVariantsLargeFalsePaddingVertical: 10,
  textGap: 2,
  sendVariantsLargeTrueMinHeight: 44,
  sendVariantsLargeTrueBorderRadius: 22,
  sendVariantsLargeTrueMarginLeft: 56,
  sendVariantsLargeFalseMinHeight: 34,
  sendVariantsLargeFalsePaddingHorizontal: 13,
}

export const MATERIALS_MODAL_LAYOUT = { glassButtonIconSize: 20, headerPaddingTop: 14, tabsPaddingTop: 6 }

export const MATERIALS_NOTE_LAYOUT = { notePaddingHorizontal: 36 }

export const MATERIALS_SEARCH_LAYOUT = { searchIconSize: 20, xIconSize: 12, fieldPaddingRight: 6, clearMarginRight: -6 }

export const MATERIALS_SKELETON_LAYOUT = {
  skeletonWidth: 40,
  skeletonHeight: 12,
  skeletonWidth2: 44,
  skeletonHeight2: 44,
  skeletonHeight3: 14,
  skeletonWidth3: 96,
  skeletonHeight4: 34,
  headPaddingTop: 18,
  headPaddingBottom: 6,
  rowMinHeight: 68,
  rowPaddingVertical: 10,
}

export const CITED_ERROR_STATUS = 409

export const ACTION_ICON = { close: 'x', add: 'plus', link: 'link', upload: 'up' } as const

export const ACTION_SYMBOL = { link: 'link', upload: 'square.and.arrow.up' } as const
