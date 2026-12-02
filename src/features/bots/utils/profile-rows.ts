import { ALLOWED_ROW, ALWAYS_LABEL, COLOR_ROW, COMPANIES_ROW, DELETE_ROW, FIT_LABEL, MATERIALS_LABEL, NOTIFY_LABEL, POSTING_LABEL, REVOKE_LABEL, SCHEDULES_ROW, SITE_KIND, BOT_TEXT as T } from '../constants'
import type { ProfileGroupsInput, ProfileRow } from '../types'
import { schedulesValue } from './schedules'

export const deadlineValue = (deadline: Date | null) =>
  deadline === null ? ALWAYS_LABEL : `${deadline.getMonth() + 1}${T.month}${deadline.getDate()}${T.day}${T.deadlineTail}`

export const fitValue = (score: number) => String(score)

export const materialValue = (count: number) => `${count}${T.count}`

export const companiesValue = (count: number) => `${count}${T.count}`

export const companiesTitle = (count: number) => `${COMPANIES_ROW} ${count}${T.count}`

export const deleteTitle = (name: string) => `${name}${T.deleteConfirm}`

export const allowedValue = (count: number) => `${count}${T.count}`

export const allowedA11y = (count: number) => `${ALLOWED_ROW} ${count}${T.count}`

export const allowedTitle = (count: number) => `${ALLOWED_ROW} ${count}`

export const allowedLine = (at: Date, kind: keyof typeof SITE_KIND | 'other') =>
  [`${at.getMonth() + 1}${T.month}${at.getDate()}${T.day}${T.allowedTail}`, kind === 'other' ? '' : SITE_KIND[kind]].filter((part) => part !== '').join(' · ')

export const revokeA11y = (host: string) => `${host} ${REVOKE_LABEL}`

export const colorA11y = (index: number) => `${T.color}${index + 1}`

export const profileGroups = (input: ProfileGroupsInput): ProfileRow[][] => {
  const facts: ProfileRow[] = []
  if (input.posting) facts.push({ id: 'posting', label: POSTING_LABEL, value: deadlineValue(input.posting.deadline) })
  if (input.fitScore != null) facts.push({ id: 'fit', label: FIT_LABEL, value: fitValue(input.fitScore) })
  const docs: ProfileRow[] = []
  if (input.materialCount != null) docs.push({ id: 'materials', label: MATERIALS_LABEL, value: materialValue(input.materialCount) })
  if (input.allowedCount) docs.push({ id: 'allowed', label: ALLOWED_ROW, value: allowedValue(input.allowedCount) })
  if (input.kind === 'push' && input.companyCount) docs.push({ id: 'companies', label: COMPANIES_ROW, value: companiesValue(input.companyCount) })
  const prefs: ProfileRow[] = []
  if (input.scheduleCount !== undefined) prefs.push({ id: 'schedules', label: SCHEDULES_ROW, value: schedulesValue(input.scheduleCount) })
  if (input.kind === 'company') prefs.push({ id: 'color', label: COLOR_ROW })
  prefs.push({ id: 'notify', label: NOTIFY_LABEL })
  const groups = [facts, docs, prefs].filter((group) => group.length > 0)
  if (input.kind === 'company') groups.push([{ id: 'delete', label: DELETE_ROW }])
  return groups
}
