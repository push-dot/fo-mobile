import { localized, plural } from '@/shared/i18n'
import { spacing } from '@push/design-system'
import { QUERY_KEYS } from '@/shared/infrastructure/query-keys'
import type { AddAction, EmptyCopy, LinkLabel, ListSize, ListSizeSpec, MaterialKind, MaterialSection, MaterialTab, TabOption } from './types'

export const PM8_MDET_TITLE = { fontSize: 22, lineHeight: 30, weight: '700' } as const

export const PM8_MDET_HEAD = { minHeight: 52, paddingTop: spacing[1], paddingBottom: spacing[2] } as const


export const MATERIALS_TITLE = localized({ ko: '자료', en: 'Materials' })

export const TABS: TabOption[] = [
  { key: 'all', label: localized({ ko: '전체', en: 'All' }) },
  { key: 'doc', label: localized({ ko: '서류', en: 'Docs' }) },
  { key: 'bookmark', label: localized({ ko: '북마크', en: 'Saved' }) },
  { key: 'link', label: localized({ ko: '링크', en: 'Links' }) },
]

export const SECTION_LABEL: Record<MaterialSection, string> = { doc: localized({ ko: '서류', en: 'Documents' }), bookmark: localized({ ko: '북마크', en: 'Bookmarks' }), link: localized({ ko: '링크', en: 'Links' }) }

export const SEARCH_PLACEHOLDER = localized({ ko: '자료 이름, 회사, 주소로 검색', en: 'Search by name, company, or URL' })
export const SEND_LABEL = localized({ ko: '보내기', en: 'Send' })
export const PICK_LABEL = localized({ ko: '선택', en: 'Select' })
export const PICKED_LABEL = localized({ ko: '선택됨', en: 'Selected' })

export const ADD_LABEL: Record<AddAction, string> = { link: localized({ ko: '링크 추가', en: 'Add link' }), upload: localized({ ko: '서류 올리기', en: 'Upload document' }), browse: localized({ ko: '공고 둘러보기', en: 'Browse postings' }) }

export const EMPTY: Record<MaterialTab, EmptyCopy> = {
  all: {
    title: localized({ ko: '아직 자료가 없어요', en: 'No materials yet' }),
    body: localized({ ko: '서류를 올리거나 공고를 북마크하고, 링크를 추가하면\n여기 모여요. Bot이 만든 서류도 자동으로 들어와요.', en: 'Upload documents, bookmark postings, or add links\nto collect them here. Documents your Bots make land here too.' }),
    action: 'upload',
  },
  doc: { title: localized({ ko: '아직 서류가 없어요', en: 'No documents yet' }), body: localized({ ko: '이력서나 경력기술서를 올리면 모든 Bot이\n함께 써요. Bot이 고친 서류도 여기에 저장돼요.', en: 'Upload a résumé or career summary and every Bot\ncan use it. Documents your Bots edit are saved here too.' }), action: 'upload' },
  bookmark: { title: localized({ ko: '북마크한 공고가 없어요', en: 'No bookmarked postings' }), body: localized({ ko: '채용공고에서 북마크하면 여기 모여요.\nBot한테 공고를 바로 보낼 수 있어요.', en: 'Bookmark postings in Jobs to collect them here.\nYou can send a posting straight to a Bot.' }), action: 'browse' },
  link: { title: localized({ ko: '저장한 링크가 없어요', en: 'No saved links' }), body: localized({ ko: 'GitHub, 블로그, 포트폴리오 주소를 저장해\n두면 Bot이 서류를 고칠 때 참고해요.', en: 'Save your GitHub, blog, or portfolio URL\nand Bots will use it when editing your documents.' }), action: 'link' },
}

export const SEARCH_EMPTY_BODY = localized({ ko: '자료 이름, 회사 이름, 링크 주소로\n찾아요. 다른 단어로 다시 검색해 보세요.', en: 'We search material names, company names, and URLs.\nTry a different word.' })

export const LIST_LOADING = localized({ ko: '자료를 불러오는 중이에요', en: 'Loading materials' })
export const LOAD_ERROR = { title: localized({ ko: '자료를 불러오지 못했어요', en: 'Couldn’t load materials' }), body: localized({ ko: '인터넷 연결을 확인하고 다시 시도해 주세요.', en: 'Check your internet connection and try again.' }), retry: localized({ ko: '다시 시도', en: 'Try again' }) }

export const OPEN_LABEL: Record<MaterialKind, string> = { file: localized({ ko: '서류로 들어가기', en: 'Open document' }), document: localized({ ko: '서류로 들어가기', en: 'Open document' }), posting: localized({ ko: '공고로 이동', en: 'Go to posting' }), link: localized({ ko: '바로가기', en: 'Open' }) }
export const CANCEL_LABEL = localized({ ko: '취소', en: 'Cancel' })
export const DELETE_CONFIRM = localized({ ko: '삭제', en: 'Delete' })
export const DELETE_ACTION = 'delete'
export const UNDO_LABEL = localized({ ko: '되돌리기', en: 'Undo' })
export const CITED = localized({ ko: '경력 기록에서 쓰고 있어 지울 수 없어요', en: 'It’s used in your career history, so it can’t be deleted' })
export const RESTORE_FAILED = localized({ ko: '되돌리지 못했어요', en: 'Couldn’t undo' })

export const LINK_ADD = {
  title: localized({ ko: '링크 추가', en: 'Add link' }),
  submit: localized({ ko: '추가하기', en: 'Add' }),
}

export const SEND_PICK_HINT = localized({ ko: '어느 Bot한테 보낼까요?', en: 'Which Bot should get it?' })
export const CREATE_PICK_HINT = localized({ ko: '어느 Bot에서 만들까요?', en: 'Which Bot should make it?' })

export const MATERIAL_KINDS: readonly MaterialKind[] = ['file', 'document', 'posting', 'link']

export const MY_LISTS = [QUERY_KEYS.me.all, QUERY_KEYS.documents, QUERY_KEYS.calendar] as const

export const MATERIALS_MODAL_ROUTE = 'materials/index'

export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })
export const ADD_MATERIAL_LABEL = localized({ ko: '자료 추가', en: 'Add material' })
export const SEARCH_LABEL = localized({ ko: '자료 검색', en: 'Search materials' })
export const CLEAR_SEARCH_LABEL = localized({ ko: '검색어 지우기', en: 'Clear search' })
export const DETAIL_LABEL = localized<(title: string) => string>({ ko: (title) => `${title} 자세히`, en: (title) => `${title} details` })
export const LINK_URL_LABEL = localized({ ko: '링크 주소', en: 'URL' })
export const LINK_URL_PLACEHOLDER = 'https://'
export const WEB_URL = /^https?:\/\/[^\s@/]+\.[^\s@]+$/

export const LINK_LABEL: Record<LinkLabel, string> = {
  job: localized({ ko: '채용 페이지', en: 'Careers page' }),
  github: 'GitHub',
  portfolio: localized({ ko: '포트폴리오', en: 'Portfolio' }),
  blog: localized({ ko: '블로그', en: 'Blog' }),
  linkedin: 'LinkedIn',
  other: localized({ ko: '기타', en: 'Other' }),
}
export const NOUN: Record<MaterialKind, string> = { file: localized({ ko: '서류', en: 'Document' }), document: localized({ ko: '서류', en: 'Document' }), posting: localized({ ko: '북마크', en: 'Bookmark' }), link: localized({ ko: '링크', en: 'Link' }) }
export const SECTION_OF: Record<MaterialKind, MaterialSection> = { file: 'doc', document: 'doc', posting: 'bookmark', link: 'link' }

export const SOON_DAYS = 7
export const DAY_MS = 24 * 60 * 60_000
export const BATCHIM = { base: 0xac00, last: 11171, finals: 28 } as const
export const PROFILE_HOSTS = new Set(['github.com'])
export const LINKEDIN_HOST = /(^|\.)linkedin\.com$/

export const ROW_COPY = {
  alwaysOpen: localized({ ko: '상시 채용', en: 'Always open' }),
  closesOn: localized<(date: string) => string>({ ko: (date) => `마감 ${date}`, en: (date) => `Closes ${date}` }),
  closesSoon: localized<(date: string, left: number) => string>({ ko: (date, left) => `마감 ${date}(D-${left})`, en: (date, left) => `Closes ${date} (D-${left})` }),
  dDay: '(D-',
  closeParen: ')',
  byUser: localized({ ko: '직접 올림', en: 'Uploaded by you' }),
  byBot: localized({ ko: 'Bot이 만듦', en: 'Made by Bot' }),
  madeByPush: localized<(name: string) => string>({ ko: (name) => `${name}이 만듦`, en: (name) => `Made by ${name}` }),
  madeByBot: localized<(name: string) => string>({ ko: (name) => `${name} Bot이 만듦`, en: (name) => `Made by ${name} Bot` }),
  botSuffix: ' Bot',
  pushProfile: localized({ ko: 'Push 프로필', en: 'Push profile' }),
  posting: localized({ ko: '공고', en: 'Posting' }),
  bookmarkedOn: localized<(date: string) => string>({ ko: (date) => `북마크 ${date}`, en: (date) => `Bookmarked ${date}` }),
  link: localized({ ko: '링크', en: 'Link' }),
  addedOn: localized<(date: string) => string>({ ko: (date) => `${date} 추가`, en: (date) => `Added ${date}` }),
  joiner: ' · ',
  pages: localized<(pages: number) => string>({ ko: (pages) => `${pages}쪽`, en: (pages) => `${pages} ${plural(pages, 'page')}` }),
  closedOn: localized<(date: string) => string>({ ko: (date) => `${date} (마감)`, en: (date) => `${date} (closed)` }),
  newcomer: localized({ ko: '신입', en: 'Entry level' }),
  years: localized<(years: string) => string>({ ko: (years) => `${years}년`, en: (years) => `${years} yrs` }),
  yearsOrMore: localized<(years: number) => string>({ ko: (years) => `${years}년 이상`, en: (years) => `${years}+ yrs` }),
} as const

export const FACT_LABEL = { kind: localized({ ko: '종류', en: 'Type' }), madeAt: localized({ ko: '만든 곳', en: 'Made in' }), edited: localized({ ko: '수정', en: 'Edited' }), usedIn: localized({ ko: '쓰인 대화', en: 'Used in chat' }), deadline: localized({ ko: '마감', en: 'Deadline' }), career: localized({ ko: '경력', en: 'Experience' }), location: localized({ ko: '위치', en: 'Location' }), bookmark: localized({ ko: '북마크', en: 'Bookmarks' }), address: localized({ ko: '주소', en: 'URL' }), added: localized({ ko: '추가', en: 'Added' }) } as const

export const SEARCH_EMPTY_COPY = localized<(word: string, batchim: boolean) => string>({
  ko: (word, batchim) => `‘${word}’${batchim ? '과' : '와'} 맞는 자료가 없어요`,
  en: (word) => `No materials match ‘${word}’`,
})
export const DELETE_COPY = {
  title: localized<(title: string, batchim: boolean) => string>({ ko: (title, batchim) => `‘${title}’${batchim ? '을' : '를'} 삭제할까요?`, en: (title) => `Delete ‘${title}’?` }),
  body: localized({ ko: '30일 뒤 완전히 지워져요.', en: 'It will be permanently deleted after 30 days.' }),
  done: localized<(noun: string) => string>({ ko: (noun) => `${noun}를 삭제했어요`, en: (noun) => `${noun} deleted` }),
  failed: localized<(noun: string) => string>({ ko: (noun) => `${noun}를 삭제하지 못했어요`, en: (noun) => `Couldn’t delete the ${noun.toLowerCase()}` }),
} as const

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
