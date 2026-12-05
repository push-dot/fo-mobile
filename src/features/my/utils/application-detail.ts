import { careerLabel } from '@push/shared'
import { APPLICATION_COPY, EMPLOYMENT_TYPES, MY_TEXT as T } from '../constants'
import type { HubDocument, PostingPlace } from '../types'
import { LOCALE } from '@/shared/i18n'

export const descriptionLines = (description: string) =>
  description
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

export const postingBadges = (p: Parameters<typeof careerLabel>[0] & PostingPlace) => {
  const career = careerLabel(p, LOCALE)
  const employment = EMPLOYMENT_TYPES.find((t) => t.key === p.employmentType)?.label
  return [
    p.location,
    career ? (career === APPLICATION_COPY.newcomer ? career : `${APPLICATION_COPY.career} ${career}`) : null,
    employment ?? null,
  ].filter((label): label is string => !!label)
}

export const sourceLinkLabel = (company: string) => T.sourceLink(company)

export const appliedDocumentId = (docs: Pick<HubDocument, 'id' | 'applicationId'>[] | undefined, applicationId: string, fallback?: string) =>
  docs?.find((d) => d.applicationId === applicationId)?.id ?? fallback
