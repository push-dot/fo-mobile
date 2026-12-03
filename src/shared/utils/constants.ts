import { localized } from '@/shared/i18n'
import type { DateFormat } from './types'
export const MIN = 60_000
export const HOUR = 60 * MIN
export const DAY = 24 * HOUR

export const WEEKDAYS = localized({ ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] })
export const FIRST_YEAR = 1970
export const TIME_AGO = { now: localized({ ko: '방금 전', en: 'Just now' }), minutes: localized({ ko: '분 전', en: 'm ago' }), hours: localized({ ko: '시간 전', en: 'h ago' }), yesterday: localized({ ko: '어제', en: 'Yesterday' }), days: localized({ ko: '일 전', en: 'd ago' }) } as const
export const MERIDIEM = { am: localized({ ko: '오전', en: 'AM' }), pm: localized({ ko: '오후', en: 'PM' }) } as const
export const DATE_UNIT = { year: localized({ ko: '년', en: '' }), month: localized({ ko: '월', en: '/' }), day: localized({ ko: '일', en: '' }) } as const
export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const
export const DATE_FORMAT = localized<DateFormat>({
  ko: {
    monthDay: (month, day) => `${month}월 ${day}일`,
    yearMonth: (year, month) => `${year}년 ${month}월`,
    fullDate: (year, month, day) => `${year}년 ${month}월 ${day}일`,
    clock: (pm, hour, minute) => `${pm ? '오후' : '오전'} ${hour}:${minute}`,
    hour: (pm, hour) => `${pm ? '오후' : '오전'} ${hour}시`,
  },
  en: {
    monthDay: (month, day) => `${MONTH_NAMES[month - 1]} ${day}`,
    yearMonth: (year, month) => `${MONTH_NAMES[month - 1]} ${year}`,
    fullDate: (year, month, day) => `${MONTH_NAMES[month - 1]} ${day}, ${year}`,
    clock: (pm, hour, minute) => `${hour}:${minute} ${pm ? 'PM' : 'AM'}`,
    hour: (pm, hour) => `${hour} ${pm ? 'PM' : 'AM'}`,
  },
})

export const RECENT_LIMIT = 3

export const SHEET_TOP_GAP = 16
export const MIN_SHEET_SCROLL = 96

export const WORD_JOINER = '\u2060'
export const HANGUL_RANGE = '가-힣'
export const LATIN_RANGE = 'A-Za-z0-9'
export const HANGUL_FULL_NAME = new RegExp(`^[${HANGUL_RANGE}]{3}$`)

export const FILE_EXTENSION = /(?<=.)\.(pdf|docx?|hwpx?|pptx?|xlsx?|txt|md|png|jpe?g)$/i

export const XL_BOARD_TEXT_SCALE = 1.2
export const XL_TEXT_SCALE = 1.5
export const XL_CHROME = { regular: { button: 44, row: 56 }, xl: { button: 52, row: 68 } } as const

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const TEXT_WIDTH_REGULAR: readonly number[] = [224, 323, 474, 555, 555, 921, 680, 278, 338, 338, 467, 555, 278, 347, 278, 392, 555, 555, 555, 555, 555, 555, 555, 555, 555, 555, 278, 278, 555, 555, 555, 474, 946, 608, 657, 638, 688, 589, 552, 689, 728, 293, 535, 646, 543, 812, 723, 742, 633, 742, 635, 596, 599, 721, 575, 878, 573, 531, 603, 338, 392, 338, 555, 559, 606, 563, 618, 510, 620, 554, 325, 564, 607, 275, 275, 552, 284, 926, 610, 606, 620, 620, 388, 468, 377, 607, 521, 802, 498, 521, 475, 338, 270, 338, 555]
export const TEXT_WIDTH_REGULAR_OTHER = { '·': 561, '›': 302 }
export const TEXT_WIDTH_SEMIBOLD: readonly number[] = [226, 357, 546, 580, 580, 951, 723, 311, 367, 367, 495, 580, 311, 364, 311, 389, 580, 580, 580, 580, 580, 580, 580, 580, 580, 580, 311, 311, 580, 580, 580, 503, 990, 632, 674, 651, 707, 608, 576, 709, 749, 319, 559, 675, 568, 842, 742, 762, 658, 762, 669, 616, 618, 740, 606, 904, 611, 566, 610, 367, 389, 367, 580, 565, 620, 583, 637, 522, 637, 573, 359, 588, 631, 296, 297, 589, 306, 953, 632, 620, 637, 637, 423, 487, 408, 629, 560, 846, 544, 559, 501, 367, 289, 367, 580]
export const TEXT_WIDTH_SEMIBOLD_OTHER = { '·': 583, '›': 318 }

export const TEXT_WIDTH_WIDE = 920
