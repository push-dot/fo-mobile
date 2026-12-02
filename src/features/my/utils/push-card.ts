import { DOCS_TAB_COPY, MY_TEXT as T } from '../constants'
import type { HubDocument, PushCardApplication, PushCardLines } from '../types'
import { fitTen } from './fit-ten'

export const pushCardLines = (
  doc: Pick<HubDocument, 'title'>,
  application: PushCardApplication | null,
) =>
  application
    ? { title: application.title, company: application.company, score: fitTen(application.fitScore), doc: doc.title }
    : { title: doc.title, company: '', score: '', doc: '' }

export const pushCardLabel = (lines: PushCardLines, date: string | null) =>
  [lines.company, lines.title, lines.score && `${DOCS_TAB_COPY.fitOutOf} ${lines.score}${T.unitScore}`, lines.doc, date].filter(Boolean).join(', ')

export const pushDocSub = (lines: Pick<PushCardLines, 'doc'>, date: string | null) => [lines.doc, date].filter(Boolean).join(' · ')
