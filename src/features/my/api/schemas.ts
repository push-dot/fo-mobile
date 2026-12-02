import type { ProfileDraft } from '@push/api-client'
import { COPY_DEFAULT_LANGUAGE, COPY_DEFAULT_TEMPLATE, DEFAULT_TIME_ZONE, DOCUMENT_ARCHIVED, EVENT_DEFAULT_MS } from '../constants'
import type { CopySource, CopyVersion, DocumentList, NewCalendarEvent, ResumeDraft } from '../types'
import { copyTitle } from '../utils'

export const toResumeDraft = (d: ProfileDraft): ResumeDraft => ({
  pageCount: null,
  email: null,
  links: [],
  projects: [],
  profile: {
    displayName: d.displayName,
    headline: d.headline,
    jobCategory: null,
    tenureYears: d.tenureYears,
    intro: d.intro,
    careers: d.careers.map((c) => ({
      company: c.company,
      role: c.title,
      startedOn: c.start,
      endedOn: c.end || null,
      description: '',
    })),
    skills: d.skills,
  },
})

export const copyBody = (doc: CopySource) => ({
  applicationId: doc.applicationId,
  title: copyTitle(doc.title),
  kind: doc.kind,
  template: doc.template || COPY_DEFAULT_TEMPLATE,
  language: doc.language || COPY_DEFAULT_LANGUAGE,
})

export const copyVersionBody = (revision: number, version: CopyVersion) => ({
  expectedRevision: revision,
  content: version.content,
  blocks: (version.blocks ?? []).map(({ id, text, evidenceRefs }) => ({ id, text, ...(evidenceRefs === undefined ? {} : { evidenceRefs }) })),
})

export const profileConvertBody = () => ({})

export const eventBody = (body: NewCalendarEvent, timeZone: string | undefined) => ({
  ...body,
  endsAt: new Date(Date.parse(body.startsAt) + EVENT_DEFAULT_MS).toISOString(),
  timeZone: timeZone || DEFAULT_TIME_ZONE,
})

export const activeDocuments = <T extends DocumentList>(r: T) => ({ ...r, data: r.data.filter((d) => d.status !== DOCUMENT_ARCHIVED) })
