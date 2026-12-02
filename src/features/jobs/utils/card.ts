import { postingPath } from '@/shared/navigation/routes'
import { BOOKMARK_LABEL, HEX_COLOR as HEX, JOB_CARD, UNBOOKMARK_LABEL } from '../constants'

export const shade = (hex: string) =>
  `#${HEX.channelStarts.map((i) => Math.round(parseInt(hex.slice(i, i + HEX.channelWidth), HEX.radix) * JOB_CARD.shade).toString(HEX.radix).padStart(HEX.channelWidth, '0')).join('')}`

export const cardMediaHeight = (width: number) => Math.round(width * JOB_CARD.mediaRatio)

export const companyInitial = (company: string) => [...company][0]

export const bookmarkLabel = (bookmarked: boolean | undefined) => (bookmarked ? UNBOOKMARK_LABEL : BOOKMARK_LABEL)

export const postingWebPath = (id: string) => postingPath(encodeURIComponent(id))
