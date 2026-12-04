import { MONTH_NAMES } from '@/shared/utils/constants'
import { localized } from '@/shared/i18n'
import { spacing } from '@push/design-system'
import { hitSlopTo } from '@/theme/hit-target'
import { cssShadow, largeType, type } from '@/theme/tokens'
import type { ButtonSize, ButtonVariant, ButtonSizeSpec, ButtonVariantSpec, SymbolMap } from './types'

export const SPINNER = { size: 12, box: 16, radius: 6, stroke: 2, trackOpacity: 0.25, turnMs: 1000 } as const
export const LOADING_INDICATOR = { size: 32, stroke: 4, turnMs: 900, arc: 0.28 } as const
export const LOADING_LABEL = localized({ ko: '불러오는 중', en: 'Loading' })
export const TOAST_MS = { plain: 2500, action: 5000 } as const
export const TOAST_BOTTOM_GAP = 24
export const TOAST_SHEET_GAP = 29
export const TOAST_TAB_GAP = 14
export const TOAST_CTA_OFFSET = 92
export const TOAST_ACTION_HEIGHT = 44
export const TOAST_IOS_PAD = 10
export const TOAST_SLIDE = { ios: -24, android: 24 } as const
export const TOAST_SHAPE = {
  ios: { radius: 26, minHeight: 64, top: 2, shadow: cssShadow.banner },
  android: { radius: 4, minHeight: 52, top: 0, shadow: cssShadow.toast },
} as const
export const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)
export const GRABBER = { ios: { width: 36, height: 5, borderRadius: 3 }, android: { width: 32, height: 4, borderRadius: 2 } } as const
export const PRESS_SCALE = 0.97
export const DISABLED_OPACITY = 0.4
export const PENDING_OPACITY = 0.45
export const SHEET_ACTION_GAP = 6
export const IOS_SHEET_ACTION_GAP = 20
export const SHEET_GAP = 14
export const SHEET_SLIM_ACTION_BOTTOM = 6
export const SHEET_SLIM_ACTION = { minHeight: 52, borderRadius: 26 } as const
export const SHEET_LAYOUT = { gap: spacing[1], topGap: 0, actionGap: 10, buttonsTop: 10, bottomExtra: 12 } as const
export const SHEET_MAX = 0.6
export const BADGE_MAX = 99
export const BADGE_OVERFLOW = '99+'
export const CLOSE_LABEL = localized({ ko: '닫기', en: 'Close' })
export const CANCEL_LABEL = localized({ ko: '취소', en: 'Cancel' })
export const BACK_LABEL = localized({ ko: '뒤로', en: 'Back' })
export const RETRY_LABEL = localized({ ko: '다시 시도', en: 'Try again' })
export const RESET_LABEL = localized({ ko: '초기화', en: 'Reset' })
export const SEE_ALL_LABEL = localized({ ko: '전체 보기', en: 'See all' })
export const SCREEN_FAILED = localized({ ko: '화면을 불러오지 못했어요', en: 'Couldn’t load the screen' })
export const YEAR_LABEL = localized<(year: number | undefined) => string>({ ko: (year) => `${year}년`, en: (year) => String(year) })
export const MONTH_LABEL = localized<(month: number) => string>({ ko: (month) => `${month}월`, en: (month) => MONTH_NAMES[month - 1] ?? String(month) })
export const PICKER_LABEL = { year: localized({ ko: '연도', en: 'Year' }), month: localized({ ko: '월', en: 'Month' }) } as const
export const DATE_FIELD_HEIGHT = 48
export const TEXT_FIELD_HEIGHT = { slim: 40, compact: 48, regular: 56 } as const
export const CHIP_HEIGHT = { regular: 34, sheet: 36 } as const
export const CHIP_PADDING = { side: 14, checked: 10, leadInset: 5 } as const
export const CHIP_TRAIL = { chev: { name: 'chev', size: 14 }, menu: { name: 'down', size: 14 }, remove: { name: 'x', size: 12 } } as const
export const EMPTY_SCREEN_TOP = 276
export const EMPTY_SETTLE_MS = 150
export const XL_ROW_HEIGHT = 80
export const XL_ROW_VALUE = { fontSize: 18 } as const
export const XL_ROW_LABEL = { fontSize: largeType.b1.fontSize, lineHeight: largeType.b2.lineHeight } as const
export const SETTINGS_ROW_HEIGHT = 56
export const WHEEL_HEIGHT = { full: 180, columns: 150, short: 120 } as const
export const WHEEL_ROW = 38
export const SEGMENT_HEIGHT = { regular: 44, slim: 40, compact: 34 } as const
export const SEGMENT_COMPACT_WIDTH = 196
export const FILTER_NAV = { height: 52, resetMinWidth: 56, resetSlop: 12 } as const
export const TOP_BAR = { tallRow: 60, rightGap: 10, tallRightGap: 8, androidRightGap: 2, rightMargin: 8, blur: 30, zIndex: 3, veilOpacity: 0.6, tallGap: 10, rowGap: 2 } as const
export const WORDMARK = { trackEm: -0.04, boardDrop: 2.7, boardSize: 24, boardLineHeight: 28, lineNum: 7, lineDen: 6 } as const
export const MENU_ICON = { icon: 20, check: 18 } as const
export const NATIVE_TEXT_ITEM_SIZE = 14
export const IOS_HOME_LIFT = 6
export const MULTILINE_ROWS = 4
export const FONT_LINE_EM = 1.448
export const FLOAT_SHEET_INSET = 8
export const GROW_MS = 900
export const WORD_CLAMP_SPACE_EM = 0.27
export const CHECK_GLYPH = '✓'
export const AVATAR_SCALE = { squareRadius: 0.28, squareInitial: 0.4, roundInitial: 0.36 } as const
export const SPINNER_ARC = `M${SPINNER.box / 2} ${SPINNER.box / 2 - SPINNER.radius}a${SPINNER.radius} ${SPINNER.radius} 0 0 1 ${SPINNER.radius} ${SPINNER.radius}`
export const SPINNER_TRACK_ALPHA = Math.round(SPINNER.trackOpacity * 255)
  .toString(16)
  .padStart(2, '0')
export const LOADING_INDICATOR_RADIUS = (LOADING_INDICATOR.size - LOADING_INDICATOR.stroke) / 2
export const LOADING_INDICATOR_CIRC = 2 * Math.PI * LOADING_INDICATOR_RADIUS
export const FILTER_RESET_SLOP = { ...hitSlopTo(type.h3.lineHeight), left: FILTER_NAV.resetSlop, right: FILTER_NAV.resetSlop }
export const COMPOSE_BOLD = { fontWeight: 'bold' } as const
export const TOP_BAR_EDGE = { ios: spacing[3], other: spacing[2] } as const
export const TOP_BAR_TITLE_MARGIN = spacing[2]
export const WHEEL_SNAP_PAD = (WHEEL_HEIGHT.columns - WHEEL_ROW) / 2
export const SEGMENT_INSET = spacing[1]
export const SEGMENT_VARIANT = {
  regular: { height: SEGMENT_HEIGHT.regular, width: undefined, group: 'tablist', item: 'tab', state: (on: boolean) => ({ selected: on }) },
  slim: { height: SEGMENT_HEIGHT.slim, width: undefined, group: 'tablist', item: 'tab', state: (on: boolean) => ({ selected: on }) },
  compact: { height: SEGMENT_HEIGHT.compact, width: SEGMENT_COMPACT_WIDTH, group: 'radiogroup', item: 'radio', state: (on: boolean) => ({ checked: on }) },
} as const
export const NO_INSETS = { top: 0, right: 0, bottom: 0, left: 0 }
export const TEXT_LINE_EPSILON = { ios: 0.01, other: 0 } as const
export const BOARD_TRACK = { from: 16, iosEm: 0.0015, otherEm: 0 } as const
export const BUTTON_GAP = 6
export const BUTTON_SIZES: Record<ButtonSize, ButtonSizeSpec> = {
  lg: { minHeight: 56, radius: 'buttonRadius', paddingHorizontal: spacing[5], text: 'button', fontSize: type.button.fontSize, icon: 18 },
  md: { minHeight: 48, radius: 'buttonRadius', paddingHorizontal: spacing[5], text: 'b2', fontSize: type.b2.fontSize, icon: 16 },
  pill: { minHeight: 44, radius: 22, paddingHorizontal: spacing[5], text: 'c1', fontSize: 14, icon: 16 },
  sm: { minHeight: 40, radius: 'buttonSmRadius', paddingHorizontal: 14, text: 'c1', fontSize: 14, icon: 16 },
}
export const BUTTON_VARIANTS: Record<ButtonVariant, ButtonVariantSpec> = {
  primary: { fill: 'ac', pressedFill: 'acPress', ink: 'accent' },
  secondary: { fill: 'fill', ink: 't1' },
  danger: { fill: 'red', ink: 'accent' },
}
export const HEADER_SYMBOLS: SymbolMap = {
  more: 'ellipsis',
  share: 'square.and.arrow.up',
  bookmark: 'bookmark',
  search: 'magnifyingglass',
  inbox: 'tray',
  gear: 'gearshape',
  bell: 'bell',
  plus: 'plus',
  x: 'xmark',
}
export const ACTIVE_HEADER_SYMBOLS: SymbolMap = {
  bookmark: 'bookmark.fill',
  inbox: 'tray.fill',
  gear: 'gearshape.fill',
  bell: 'bell.fill',
}
export const BADGE_BOX = { minHeight: 22, paddingHorizontal: 7 } as const
export const BLUR_VEIL_OPACITY = 0.2
export const CHIP_ICON = { lead: 16, checkSheet: 16, check: 14, label: 14 } as const
export const CTA_BAR = { fadeLight: [0, 0.6, 1], fadeSolid: [0, 0.72, 1], zIndex: 4, paddingTop: 14, bottomIos: 6, bottomOther: 10 } as const
export const DATE_PICKER_ICON = 18
export const FLOATING_HEADER = { fade: [0, 0.7, 1], zIndex: 3 } as const
export const GLASS_ACTION = { iconSize: 22, filledIconSize: 16, width: 40, hitSlop: 4, badgeRight: 2, badgeSize: 18, badgePadding: 5 } as const
export const ICON_SIZE = 24
export const ICON_3D_SIZE = 30
export const RECENT_LIST_CHEVRON = 18
export const SEGMENT_SPRING = { speed: 18, bounciness: 2 } as const
export const SETTINGS_NOTE_LINE_HEIGHT = 17
export const SETTINGS_ROW_ICON = { picker: 14, chevron: 16, trailGap: 2 } as const
export const SHEET_HEAD = { paddingTop: 14, paddingBottom: 6 } as const
export const FLOAT_SHEET_MIN_IOS = 26
export const SKELETON_RADIUS = 8
export const STATUS_NOTE_SIDE = 40
export const TEXT_FIELD_ICON = { slim: 17, search: 20, regular: 18 } as const
export const TOAST_IOS_LINE_HEIGHT = 20
export const WHEEL_RADIO_HEIGHT = 50
export const WORD_CLAMP = { probeWidth: 2000, ellipsisWidth: 48 } as const
export const DECIMAL_RADIX = 10
