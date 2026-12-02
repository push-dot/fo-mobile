import { ME_CONTACT_COPY, MOCK_TIMING } from './constants'
import { mock } from './server'
import { patchProfile } from './me-profile'
import type { MockBadgeBody, MockCodeBody, MockContact, MockEmailBody, MockMail, MockPhoneBody } from './types'

const contact: MockContact = { phone: null, email: null, loginEmail: 'seojun@push.app' }
const mail: MockMail = { to: null, companyTo: null, verification: null }
const contactError = (status: number, code: string, details?: Record<string, unknown>) => ({ status, body: { error: { code, message: code, details } } })
const codeOf = (body: unknown) => (body as MockCodeBody | undefined)?.code ?? ''
mock('GET', 'me/contact', () => ({ data: contact }))
mock('POST', 'me/contact/phone', ({ body }) => {
  const b = body as MockPhoneBody
  const canMoveDocuments = codeOf(body) === '222222'
  if (codeOf(body) === '111111') return contactError(400, 'PHONE_CODE_INVALID', { attemptsLeft: 4 })
  if ((canMoveDocuments || codeOf(body) === '333333') && b.moveDocuments !== true) {
    return contactError(409, 'PHONE_TAKEN', { conflict: 'PHONE', provider: 'phone', canMoveDocuments })
  }
  contact.phone = b.phone
  const moved = canMoveDocuments ? { documents: 2, files: 1 } : { documents: 0, files: 0 }
  return { data: { phone: b.phone, ...(b.moveDocuments === true ? { moved } : {}) } }
})
mock('POST', 'me/contact/email/send', ({ body }) => {
  const email = String((body as MockEmailBody | undefined)?.email ?? '').trim().toLowerCase()
  if (email === contact.loginEmail) {
    contact.email = email
    return { data: { email, verified: true } }
  }
  mail.to = email
  return { status: 202, body: { data: { cooldownSeconds: MOCK_TIMING.codeCooldownSeconds, expiresAt: new Date(Date.now() + MOCK_TIMING.codeExpiresMs).toISOString() } } }
})
mock('POST', 'me/contact/email', ({ body }) => {
  const email = String((body as MockEmailBody | undefined)?.email ?? '')
  if (email !== mail.to || codeOf(body) === '111111') return contactError(400, 'EMAIL_CODE_INVALID', { attemptsLeft: 4 })
  contact.email = email
  return { data: { email, verified: true } }
})

const FREE_MAIL = new Set(['gmail.com', 'naver.com', 'daum.net', 'hanmail.net', 'kakao.com', 'icloud.com', 'outlook.com', 'hotmail.com', 'yahoo.com'])
mock('GET', 'me/company-verification', () => ({ data: mail.verification }))
mock('POST', 'me/company-verification/email', ({ body }) => {
  const email = String((body as MockEmailBody | undefined)?.email ?? '').trim().toLowerCase()
  if (FREE_MAIL.has(email.split('@')[1] ?? '')) return contactError(422, 'FREE_MAIL_DOMAIN', { field: 'email' })
  if (email.startsWith('taken@')) return contactError(409, 'EMAIL_IN_USE')
  mail.companyTo = email
  return { status: 202, body: { data: { cooldownSeconds: MOCK_TIMING.codeCooldownSeconds, expiresAt: new Date(Date.now() + MOCK_TIMING.codeExpiresMs).toISOString() } } }
})
mock('POST', 'me/company-verification', ({ body }) => {
  const email = String((body as MockEmailBody | undefined)?.email ?? '')
  if (email !== mail.companyTo || codeOf(body) === '111111') return contactError(400, 'EMAIL_CODE_INVALID', { attemptsLeft: 4 })
  const domain = email.split('@')[1] ?? ''
  const now = new Date()
  const expires = new Date(now)
  expires.setFullYear(now.getFullYear() + 1)
  const companyName = ME_CONTACT_COPY.companies[domain] ?? null
  mail.verification = { email, emailDomain: domain, companyName, verifiedAt: now.toISOString(), expiresAt: expires.toISOString(), expired: false, showBadge: true }
  patchProfile({ verifiedCompany: companyName ? { name: companyName } : null })
  return { data: mail.verification }
})
mock('PATCH', 'me/company-verification', ({ body }) => {
  if (!mail.verification) return contactError(404, 'NOT_FOUND')
  const showBadge = (body as MockBadgeBody | undefined)?.showBadge !== false
  mail.verification = { ...mail.verification, showBadge }
  const name = mail.verification.companyName
  patchProfile({ verifiedCompany: showBadge && name ? { name } : null })
  return { data: mail.verification }
})
mock('DELETE', 'me/company-verification', () => {
  mail.verification = null
  patchProfile({ verifiedCompany: null })
  return { status: 204, body: null }
})
