import { DOC_VIEWER_COPY, MY_TEXT as T } from '../constants'

const ymDot = (ym: string) => ym.replace('-', '.')

export const previewPeriod = (startedOn: string, endedOn: string | null | undefined) =>
  `${ymDot(startedOn)} – ${endedOn ? ymDot(endedOn) : DOC_VIEWER_COPY.present}`

export const previewBullets = (description: string) =>
  description
    .split('\n')
    .filter(Boolean)
    .map((line) => `· ${line}`)
    .join('\n')

export const previewContact = (email: string | null, links: string[]) => [email, ...links].filter(Boolean).join(' · ')

export const extraPageCount = (pageCount: number | null) => Math.max((pageCount ?? 1) - 1, 0)

export const pageCounter = (pageCount: number) => `1 / ${pageCount}`

export const previewLabel = (name: string) => `${name}${T.previewSuffix}`
