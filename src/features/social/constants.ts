import { localized, plural } from '@/shared/i18n'
export { POST_CATEGORIES } from '@/shared/i18n'

export const MAX_COMMENT = 1000
export const TITLE_MAX = 100
export const BODY_MAX = 5000
export const TITLE_LABEL = localized({ ko: '제목', en: 'Title' })
export const TITLE_HINT = localized({ ko: '1–100자', en: '1–100 characters' })
export const BODY_LABEL = localized({ ko: '본문', en: 'Body' })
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
  save: localized({ ko: '저장', en: 'Save' }),
  unsave: localized({ ko: '저장 해제', en: 'Unsave' }),
  saved: localized({ ko: '저장했어요', en: 'Saved' }),
  unsaved: localized({ ko: '저장을 해제했어요', en: 'Unsaved' }),
  view: localized({ ko: '보기', en: 'View' }),
  undo: localized({ ko: '되돌리기', en: 'Undo' }),
  failed: localized({ ko: '잠시 후 다시 시도해 주세요', en: 'Please try again in a moment' }),
} as const
export const SAVE_SYMBOL = { on: 'bookmark.fill', off: 'bookmark' } as const
export const COMPANY_BADGE = localized({ ko: '기업', en: 'Company' })


export const POST_ROUTE = '/posts/[id]'
export const COMPOSE_ROUTE = '/(app)/(stack)/compose'
export const SAVED_BOX = 'saved'
export const POSTS_TAB = 'posts'

export const SOCIAL_TITLE = localized({ ko: '소셜', en: 'Social' })
export const SEARCH_LABEL = localized({ ko: '검색', en: 'Search' })
export const WRITE_LABEL = localized({ ko: '글쓰기', en: 'Write' })
export const RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const FEED_FAILED = localized({ ko: '글을 불러오지 못했어요', en: 'Couldn’t load posts' })
export const FEED_EMPTY = localized({ ko: '아직 올라온 글이 없어요', en: 'No posts yet' })
export const COMMENT_COUNT = localized<(count: number) => string>({ ko: (count) => `댓글 ${count}`, en: (count) => `${count} ${plural(count, 'comment')}` })
export const VIEWS_COUNT = localized<(count: number) => string>({ ko: (count) => `조회 ${count}`, en: (count) => `${count} ${plural(count, 'view')}` })
export const JOINER = ' · '
export const REPLY_LABEL = localized({ ko: '답글 달기', en: 'Reply' })
export const COMMENT_LABEL = localized({ ko: '댓글', en: 'Comments' })
export const COMMENT_PLACEHOLDER = localized({ ko: '댓글을 남겨 주세요', en: 'Leave a comment' })
export const REPLY_PLACEHOLDER = localized({ ko: '답글을 남겨 주세요', en: 'Leave a reply' })
export const REPLYING_TO = localized<(name: string) => string>({ ko: (name) => `${name}님에게 답글 남기는 중`, en: (name) => `Replying to ${name}` })
export const CANCEL_REPLY = localized({ ko: '답글 취소', en: 'Cancel reply' })
export const COMMENT_FAILED = { title: localized({ ko: '댓글을 남기지 못했어요', en: 'Couldn’t post the comment' }), body: localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' }) } as const
export const POST_FAILED = { title: localized({ ko: '글을 올리지 못했어요', en: 'Couldn’t publish the post' }), body: localized({ ko: '잠시 후 다시 시도해 주세요.', en: 'Please try again in a moment.' }) } as const
export const IMAGE_REJECTED = { title: localized({ ko: '올릴 수 없는 사진이 있어요', en: 'Some photos can’t be uploaded' }), body: localized({ ko: 'JPG, PNG, WEBP, HEIC 사진만 장당 10MB까지 올릴 수 있어요.', en: 'Only JPG, PNG, WEBP, and HEIC photos up to 10MB each can be uploaded.' }) } as const
export const POST_NOT_FOUND = localized({ ko: '게시물을 찾을 수 없어요', en: 'Post not found' })
export const MORE_LABEL = localized({ ko: '더 보기', en: 'More' })
export const SHARE_LABEL = localized({ ko: '공유하기', en: 'Share' })
export const COPY_LINK_LABEL = localized({ ko: '링크 복사', en: 'Copy link' })
export const LINK_COPIED = localized({ ko: '링크를 복사했어요', en: 'Link copied' })
export const COMPOSE_TITLE = localized({ ko: '새 글', en: 'New post' })
export const PUBLISH_LABEL = localized({ ko: '게시', en: 'Post' })
export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })
export const CATEGORY_LABEL = localized({ ko: '카테고리', en: 'Category' })
export const CATEGORY_A11Y = localized<(category: string) => string>({ ko: (category) => `카테고리, ${category}`, en: (category) => `Category, ${category}` })
export const CATEGORY_NONE = localized({ ko: '고르지 않음', en: 'None' })
export const CATEGORY_PICK = localized({ ko: '골라 주세요', en: 'Choose one' })
export const TITLE_PLACEHOLDER = localized({ ko: '제목을 입력해 주세요', en: 'Enter a title' })
export const BODY_PLACEHOLDER = localized({ ko: '나누고 싶은 이야기를 적어 주세요', en: 'Write what you’d like to share' })
export const PHOTO_LABEL = localized<(index: number) => string>({ ko: (index) => `사진 ${index}`, en: (index) => `Photo ${index}` })
export const PHOTO_REMOVE = localized<(index: number) => string>({ ko: (index) => `사진 ${index} 빼기`, en: (index) => `Remove photo ${index}` })

export const PHOTO_ADD = localized<(count: number, max: number) => string>({ ko: (count, max) => `사진 추가, ${count}/${max}`, en: (count, max) => `Add photo, ${count}/${max}` })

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

export const IMAGE_LABEL = localized({ ko: '첨부 사진', en: 'Attached photo' })
