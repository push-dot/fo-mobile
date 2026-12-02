import { describe, expect, it } from 'vitest'
import type { DiffLine } from '../types'
import { reviewRows, strongParts } from '../utils/review-doc'
import { REVIEW_DOC_TEXT } from './constants'
import type { PartsRow } from './types'

const text = (row: PartsRow) => row.parts.map((p) => p.text).join('')

describe('strongParts', () => {
  it('bolds a number that is new or moved against the removed line, not digits inside a word', () => {
    expect(strongParts(REVIEW_DOC_TEXT.apiRedesign, REVIEW_DOC_TEXT.paymentAndSettlement)).toEqual([{ text: REVIEW_DOC_TEXT.apiRedesignPrefix }, { text: '320ms → 140ms', strong: true }])
    expect(strongParts(REVIEW_DOC_TEXT.approvalRate, REVIEW_DOC_TEXT.stablePayments)).toEqual([{ text: REVIEW_DOC_TEXT.approvalRatePrefix }, { text: '99.98%', strong: true }, { text: REVIEW_DOC_TEXT.keptSuffix }])
    expect(strongParts(REVIEW_DOC_TEXT.p95ThreeWays, REVIEW_DOC_TEXT.responseMethod)).toEqual([{ text: REVIEW_DOC_TEXT.p95ThreeWays }])
  })

  it('leaves a number that the removed line already had', () => {
    expect(strongParts(REVIEW_DOC_TEXT.threeYearsFailRate, REVIEW_DOC_TEXT.threeYearsOps)).toEqual([{ text: REVIEW_DOC_TEXT.threeYearsFailRatePrefix }, { text: '2.1% → 0.3%', strong: true }])
  })

  it('bolds nothing without a removed line before it', () => {
    expect(strongParts(REVIEW_DOC_TEXT.approvalP95)).toEqual([{ text: REVIEW_DOC_TEXT.approvalP95 }])
  })

  it('bolds the word a reorder moved, not the words that stayed in place or arrived new', () => {
    expect(strongParts('Kafka · Kotlin · Spring Boot · MySQL', 'Java · Spring Boot · MySQL · Kafka')).toEqual([{ text: 'Kafka', strong: true }, { text: ' · Kotlin · Spring Boot · MySQL' }])
  })

  it('does not bold a word two unrelated sentences happen to share', () => {
    expect(strongParts(REVIEW_DOC_TEXT.peakTraffic, REVIEW_DOC_TEXT.fewerOutages)).toEqual([{ text: REVIEW_DOC_TEXT.peakTraffic }])
  })
})

describe('reviewRows', () => {
  const lines: DiffLine[] = [
    { sign: '', text: REVIEW_DOC_TEXT.resumeHeader },
    { sign: '', text: REVIEW_DOC_TEXT.careerHeading },
    { sign: '', text: REVIEW_DOC_TEXT.moapayTenure },
    { sign: '-', text: REVIEW_DOC_TEXT.paymentAndSettlement },
    { sign: '+', text: REVIEW_DOC_TEXT.achievementBullets },
    { sign: '~', text: REVIEW_DOC_TEXT.kafkaPipelineBuild },
    { sign: '+', text: REVIEW_DOC_TEXT.moapayTenureBullet },
  ]
  const rows = reviewRows(lines)

  it('reads the markdown lines of the whole document', () => {
    expect(rows.map((r) => r.kind)).toEqual(['title', 'headline', 'section', 'role', 'text', 'text', 'text', 'text', 'role'])
    expect(text(rows[0]!)).toBe(REVIEW_DOC_TEXT.kimSeojun)
    expect(text(rows[1]!)).toBe(REVIEW_DOC_TEXT.headline)
  })

  it('splits a role line from its date', () => {
    expect(text(rows[3]!)).toBe(REVIEW_DOC_TEXT.moapayBackend)
    expect(rows[3]!.date).toBe(REVIEW_DOC_TEXT.tenure)
  })

  it('keeps each changed line as its own row with its sign, a moved line as an added one', () => {
    expect(rows.slice(4, 8).map((r) => r.sign)).toEqual(['-', '+', '+', '+'])
    expect(text(rows[5]!)).toBe(REVIEW_DOC_TEXT.apiRedesign)
    expect(rows[5]!.parts.filter((p) => p.strong).map((p) => p.text)).toEqual(['320ms → 140ms'])
    expect(rows[4]!.parts.some((p) => p.strong)).toBe(false)
  })

  it('keeps the date of a changed role row', () => {
    expect(rows[8]).toMatchObject({ kind: 'role', sign: '+', date: REVIEW_DOC_TEXT.tenure })
    expect(text(rows[8]!)).toBe(REVIEW_DOC_TEXT.moapayBackend)
  })

  it('draws what the server sends today: one removed block and one added block with no document around them', () => {
    const only = reviewRows([{ sign: '-', text: REVIEW_DOC_TEXT.paymentApi }, { sign: '+', text: REVIEW_DOC_TEXT.apiRedesignKafka }])
    expect(only.map((r) => [r.sign, text(r)])).toEqual([['-', REVIEW_DOC_TEXT.paymentApi], ['+', REVIEW_DOC_TEXT.apiRedesignTitle], ['+', REVIEW_DOC_TEXT.kafkaPipeline]])
  })
})
