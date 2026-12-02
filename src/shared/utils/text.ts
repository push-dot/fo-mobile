import {
  EMAIL_PATTERN,
  HANGUL_FULL_NAME,
  HANGUL_RANGE as HANGUL,
  LATIN_RANGE as LATIN,
  TEXT_WIDTH_REGULAR as REGULAR,
  TEXT_WIDTH_REGULAR_OTHER as REGULAR_OTHER,
  TEXT_WIDTH_SEMIBOLD as SEMIBOLD,
  TEXT_WIDTH_SEMIBOLD_OTHER as SEMIBOLD_OTHER,
  TEXT_WIDTH_WIDE as WIDE,
  WORD_JOINER as WJ,
} from './constants'
import type { TextWeight } from './types'

export const keepWordsWhole = (s: string) =>
  s
    .replace(/([^\s\u2060])\(/g, `$1${WJ}(`)
    .replace(/\)(?=[^\s\u2060])/g, `)${WJ}`)
    .replace(/([^\s·\u2060])·(?=[^\s·])/g, `$1${WJ}·${WJ}`)
    .replace(new RegExp(`([${LATIN}])-(?=[${LATIN}])`, 'g'), `$1${WJ}-${WJ}`)
    .replace(new RegExp(`([${LATIN}])(?=[${HANGUL}])|([${HANGUL}])(?=[${LATIN}])`, 'g'), (_, latin, hangul) => `${latin ?? hangul}${WJ}`)

export const keepPartsWhole = (parts: readonly string[]) => {
  const whole = keepWordsWhole(parts.join(''))
  let at = 0
  return parts.map((part) => {
    let out = ''
    for (let seen = 0; seen < part.length; ) {
      if (whole[at] === WJ && part[seen] !== WJ) out += whole[at++]
      else {
        out += whole[at++]
        seen++
      }
    }
    return out
  })
}

export const clampLines = (laidOut: string[], count: number) =>
  laidOut.length <= count ? null : laidOut.slice(0, count).map((line) => line.replaceAll(WJ, '').replace(/\n$/, ''))

export const dotted = (line: string) => {
  const chars = Array.from(line.trimEnd())
  return chars.map((_, i) => `${chars.slice(0, i + 1).join('')}…`)
}

export const longestFit = (candidates: string[], widths: number[], limit: number) =>
  candidates.findLast((_, i) => (widths[i] ?? Infinity) <= limit) ?? candidates[0]!

export const givenName = (name: string) =>
  HANGUL_FULL_NAME.test(name) ? name.slice(1) : name.slice(0, 2)

export const textWidth = (text: string, size: number, weight: TextWeight = 'regular', tracking = 0) => {
  const [ascii, other] = weight === 'semibold' ? [SEMIBOLD, SEMIBOLD_OTHER] : [REGULAR, REGULAR_OTHER]
  let units = 0
  let count = 0
  for (const ch of text) {
    const code = ch.codePointAt(0)!
    units += code >= 32 && code <= 126 ? ascii[code - 32]! : (other[ch as keyof typeof other] ?? WIDE)
    count += 1
  }
  return (units * size) / 1000 + tracking * count
}

export const isEmail = (value: string) => EMAIL_PATTERN.test(value)
