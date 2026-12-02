import { RICH_BOLD_MARK, RICH_LINK, RICH_PART } from '../constants'
import type { FindCurrent } from '../types'

export const richLink = (token: string) => {
  const m = RICH_LINK.exec(token)
  return m ? { label: m[1]!, route: m[2]! } : null
}

export const shownOf = (tokens: string[]) => tokens.map((token, index) => (index % 2 ? (richLink(token)?.label ?? token.slice(RICH_BOLD_MARK.length, -RICH_BOLD_MARK.length)) : token))

export const plainOf = (text: string) => shownOf(text.split(RICH_PART)).join('')

export const isCurrentHit = (markId: string | undefined, hitsBefore: number | undefined, current: FindCurrent, hits: number) =>
  markId === undefined || hitsBefore === undefined || current.hit === undefined ? undefined : markId === current.id && current.hit >= hitsBefore && current.hit < hitsBefore + hits
