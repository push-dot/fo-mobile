import { describe, expect, it } from 'vitest'
import { ACCOUNT_REFERENCE_NOTE, ACCOUNT_REFERENCE_TITLE, AGO_COPY, CONSENT_BODY, CONSENT_TITLE, PLAN_HEADER } from '../constants'
import { docAiSub, linkMentionSub } from '../utils/copy'
import { S_COPY_TEXT } from './constants'

describe('agent s copy', () => {
  it('access mode title', () => {
  })

  it('consent title and body', () => {
    expect(CONSENT_TITLE).toBe(S_COPY_TEXT.consentRequired)
    expect(CONSENT_BODY).toBe(S_COPY_TEXT.sharedWithOtherBots)
    expect(CONSENT_BODY).not.toContain(S_COPY_TEXT.companyAi)
  })

  it('plan header and footer', () => {
    expect(PLAN_HEADER).toBe(S_COPY_TEXT.limitsByPlan)
    expect(ACCOUNT_REFERENCE_TITLE).toBe(S_COPY_TEXT.botContext)
    expect(ACCOUNT_REFERENCE_NOTE).toBe(S_COPY_TEXT.botReadsFirst)
  })

  it('mention rows read the way the boards draw them', () => {
    expect(docAiSub(AGO_COPY.now)).toBe(S_COPY_TEXT.botMadeJustNow)
    expect(linkMentionSub(S_COPY_TEXT.posting, 'https://careers.moapay.kr/jobs/1182')).toBe(S_COPY_TEXT.postingUrl)
  })
})
