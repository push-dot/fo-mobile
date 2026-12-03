export { POST_CATEGORIES } from '@push/api-client'

export const MAX_COMMENT = 1000
export const TITLE_MAX = 100
export const BODY_MAX = 5000
export const TITLE_LABEL = '제목'
export const TITLE_HINT = '1–100자'
export const BODY_LABEL = '본문'
export const MAX_IMAGES = 4
export const FEED_SKELETON_CARDS = 3
export const MAX_BYTES = 10 * 1024 * 1024
export const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
export const DEFAULT_IMAGE_TYPE = 'image/jpeg'
export const IMAGE_NAME = 'image.'
export const UPLOAD_FIELD = 'file'
export const POST_IMAGE_OPTIONS = {
  mediaTypes: ['images' as const],
  allowsMultipleSelection: true,
  quality: 0.85,
}
export const SAVE_COPY = {
  save: '저장',
  unsave: '저장 해제',
  saved: '저장했어요',
  unsaved: '저장을 해제했어요',
  view: '보기',
  undo: '되돌리기',
  failed: '잠시 후 다시 시도해 주세요',
} as const
export const SAVE_SYMBOL = { on: 'bookmark.fill', off: 'bookmark' } as const
export const COMPANY_BADGE = '기업'


export const POST_ROUTE = '/posts/[id]'
export const COMPOSE_ROUTE = '/(app)/(stack)/compose'
export const SAVED_BOX = 'saved'
export const POSTS_TAB = 'posts'

export const SOCIAL_TITLE = '소셜'
export const SEARCH_LABEL = '검색'
export const WRITE_LABEL = '글쓰기'
export const RETRY_LABEL = '다시 시도'
export const FEED_FAILED = '글을 불러오지 못했어요'
export const FEED_EMPTY = '아직 올라온 글이 없어요'
export const COMMENT_PREFIX = '댓글 '
export const VIEWS_PREFIX = ' · 조회 '
export const JOINER = ' · '
export const REPLY_LABEL = '답글 달기'
export const COMMENT_LABEL = '댓글'
export const COMMENT_PLACEHOLDER = '댓글을 남겨 주세요'
export const REPLY_PLACEHOLDER = '답글을 남겨 주세요'
export const REPLYING_SUFFIX = '님에게 답글 남기는 중'
export const CANCEL_REPLY = '답글 취소'
export const COMMENT_FAILED = { title: '댓글을 남기지 못했어요', body: '잠시 후 다시 시도해 주세요.' } as const
export const POST_FAILED = { title: '글을 올리지 못했어요', body: '잠시 후 다시 시도해 주세요.' } as const
export const IMAGE_REJECTED = { title: '올릴 수 없는 사진이 있어요', body: 'JPG, PNG, WEBP, HEIC 사진만 장당 10MB까지 올릴 수 있어요.' } as const
export const POST_NOT_FOUND = '게시물을 찾을 수 없어요'
export const MORE_LABEL = '더 보기'
export const SHARE_LABEL = '공유하기'
export const COPY_LINK_LABEL = '링크 복사'
export const LINK_COPIED = '링크를 복사했어요'
export const COMPOSE_TITLE = '새 글'
export const PUBLISH_LABEL = '게시'
export const CLOSE_LABEL = '닫기'
export const CATEGORY_LABEL = '카테고리'
export const CATEGORY_PREFIX = '카테고리, '
export const CATEGORY_NONE = '고르지 않음'
export const CATEGORY_PICK = '골라 주세요'
export const TITLE_PLACEHOLDER = '제목을 입력해 주세요'
export const BODY_PLACEHOLDER = '나누고 싶은 이야기를 적어 주세요'
export const PHOTO_PREFIX = '사진 '
export const PHOTO_REMOVE_SUFFIX = ' 빼기'
export const PHOTO_ADD_PREFIX = '사진 추가, '

export const PARAGRAPH_BREAK = /\n{2,}/
export const FEED_ITEM_SIZE = 220
export const COMMENT_ITEM_SIZE = 88
export const END_REACHED_THRESHOLD = 0.5
export const SCROLL_THROTTLE = 64
export const IMAGE_GRID = { max: 4, radius: 14, pairRatio: 1.6, feedRow: 88, detailRow: 96 } as const
export const AVATAR_SIZE = { card: 36, detail: 40, comment: 32, compose: 32 } as const
export const REPLY_INDENT = 42
export const BAND_HEIGHT = 10
export const COMPOSE_IMAGE = { size: 80, radius: 14, remove: 22, removeInset: 5 } as const
export const COMPOSE_BODY_HEIGHT = 200
export const COMPOSE_TEXT = { titleSize: 22, titleTracking: -0.66, bodyLine: 26 } as const
export const SHARE_SYMBOL = 'square.and.arrow.up'

export const AUTHOR_NAME_LAYOUT = { rowGap: 6 }

export const COMMENT_COMPOSER_LAYOUT = { pressableHitSlop: 14, xIconSize: 16 }

export const COMMENT_ROW_LAYOUT = { pressableHitSlop: 12 }

export const COMPOSE_AUTHOR_LAYOUT = { authorGap: 10 }

export const COMPOSE_CATEGORY_FIELD_LAYOUT = { downIconSize: 16, categoryMinHeight: 56 }

export const COMPOSE_IMAGE_STRIP_LAYOUT = { pressableHitSlop: 11, xIconSize: 12, plusIconSize: 22, addGap: 2 }

export const IMAGE_GRID_LAYOUT = { flex2Flex: 2, pair: 2, trio: 3 }

export const POST_CARD_LAYOUT = { wordClampTextLines: 2, chatIconSize: 16, pressedOpacity: 0.7 }

export const POST_HEADER_LAYOUT = { titleFontSize: 24, titleLineHeight: 32, bandMarginVertical: 6 }

export const POST_LIST_SKELETON_LAYOUT = {
  skeletonWidth: 36,
  skeletonHeight: 36,
  skeletonRadius: 18,
  skeletonWidth2: 64,
  skeletonHeight2: 12,
  skeletonWidth3: 96,
  skeletonHeight3: 10,
  skeletonHeight4: 18,
  skeletonHeight5: 14,
  skeletonWidth4: 72,
  authorLinesGap: 6,
}

export const ACTION_ICON = { bookmark: 'bookmark' } as const

export const ACTION_SYMBOL = { link: 'link' } as const

export const IMAGE_LABEL = '첨부 사진'
