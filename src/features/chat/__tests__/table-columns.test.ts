import { describe, expect, it } from 'vitest'
import { textWidth } from '@/shared/utils'
import { CELL, QS_HUB_PARTS } from '../constants'
import { tableColumns } from '../utils/table-columns'
import { TABLE_COLUMNS_TEXT } from './constants'

const INNER = (402 - 40) * 0.88 - 30
const starts = (widths: number[]) => widths.reduce<number[]>((all, w) => [...all, all[all.length - 1]! + w], [35]).slice(0, -1)

describe('tableColumns', () => {
  it('gives each column its widest cell and the last column the rest when the table has room (ChatPh2)', () => {
    const head = [TABLE_COLUMNS_TEXT.category, TABLE_COLUMNS_TEXT.section, TABLE_COLUMNS_TEXT.change]
    const rows = [[TABLE_COLUMNS_TEXT.strengthen, TABLE_COLUMNS_TEXT.careerMoapay, TABLE_COLUMNS_TEXT.quantifyApi], [TABLE_COLUMNS_TEXT.edit, QS_HUB_PARTS.skills.title, TABLE_COLUMNS_TEXT.kafkaFirst], [TABLE_COLUMNS_TEXT.add, TABLE_COLUMNS_TEXT.project, 'payment-retry-lab'], [TABLE_COLUMNS_TEXT.shrink, TABLE_COLUMNS_TEXT.club, TABLE_COLUMNS_TEXT.lowRelevance]]
    const [, b, c] = starts(tableColumns(head, rows, INNER))
    expect(b).toBeCloseTo(74.1, 0)
    expect(c).toBeCloseTo(177.1, 0)
  })

  it('shrinks the columns in proportion to their widest cell, none below its longest word (ChatPh1Feedback)', () => {
    const head = [TABLE_COLUMNS_TEXT.item, TABLE_COLUMNS_TEXT.now, TABLE_COLUMNS_TEXT.fixPoints]
    const rows = [[TABLE_COLUMNS_TEXT.keyword, TABLE_COLUMNS_TEXT.missingKafkaSettlement, TABLE_COLUMNS_TEXT.addToSentences], [TABLE_COLUMNS_TEXT.domain, TABLE_COLUMNS_TEXT.weakSettlement, TABLE_COLUMNS_TEXT.retryLabAsSettlement], [TABLE_COLUMNS_TEXT.achievement, TABLE_COLUMNS_TEXT.needNumbers, TABLE_COLUMNS_TEXT.quantifyApiImprovement]]
    const widths = tableColumns(head, rows, INNER)
    const [, b, c] = starts(widths)
    expect(b).toBeCloseTo(86.8, 0)
    expect(c).toBeCloseTo(190.4, 0)
    expect(widths.reduce((x, y) => x + y, 0)).toBeCloseTo(INNER, 5)
  })

  it('wraps the short-on-numbers cell inside its column like the board, which draws it on two lines (ChatPh1Feedback)', () => {
    const widths = tableColumns([TABLE_COLUMNS_TEXT.item, TABLE_COLUMNS_TEXT.now, TABLE_COLUMNS_TEXT.fixPoints], [[TABLE_COLUMNS_TEXT.keyword, TABLE_COLUMNS_TEXT.missingKafkaSettlement, TABLE_COLUMNS_TEXT.addToSentences], [TABLE_COLUMNS_TEXT.domain, TABLE_COLUMNS_TEXT.weakSettlement, TABLE_COLUMNS_TEXT.retryLabAsSettlement], [TABLE_COLUMNS_TEXT.achievement, TABLE_COLUMNS_TEXT.needNumbers, TABLE_COLUMNS_TEXT.quantifyApiImprovement]], INNER)
    expect(textWidth(TABLE_COLUMNS_TEXT.needNumbers, CELL.body, 'regular', -0.02 * CELL.body)).toBeGreaterThan(widths[1]! - CELL.padRight)
  })
})
