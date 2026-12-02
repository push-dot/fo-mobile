import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (rel: string) => readFileSync(path.join(import.meta.dirname, '../../..', rel), 'utf8')

describe('sheet pages follow their boards', () => {
  it('paints the QsPostAll and QsReplyAll page white, the review on the system sheet fill with a 56 fade', () => {
    expect(read('features/chat/components/quick-start/quick-start-frame.tsx')).toMatch(/<PageModal[^>]*\bsheet white\b/)
    const review = read('features/chat/components/review/review-sheet.tsx')
    expect(review).not.toMatch(/<PageModal[^>]*\bwhite\b/)
    expect(review).toContain('fadeAbove={REVIEW_SHEET_LAYOUT.sheetFadeAbove}')
    expect(read('features/chat/constants.ts')).toMatch(/REVIEW_SHEET_LAYOUT = \{[^}]*\bsheetFadeAbove: 56\b/)
  })

  it('fits the five link kinds on one row: 12 padded chips, 6 apart', () => {
    const page = read('features/materials/constants.ts')
    expect(page).toContain('KIND_GAP = 6')
    expect(page).toContain('padding: spacing[3], height: 36')
  })

  it('spaces the quick-start cards and lists as QsPost, QsPostAll and QsGap draw them', () => {
    const cards = read('features/chat/components/quick-start/quick-start-cards.tsx')
    const listRows = read('features/chat/components/quick-start/quick-start-list.tsx')
    const frame = read('features/chat/components/quick-start/quick-start-frame.tsx')
    const body = read('features/chat/components/quick-start/quick-start-body.tsx')
    expect(cards).toContain('gap={all ? spacing[2] : spacing[3]}')
    expect(cards).toContain('flat={all}')
    expect(cards).toContain('moreGap={spacing[3]}')
    expect(listRows).toContain("moreGap={layout === 'reply' ? 0 : spacing[3]}")
    expect(frame).toContain('paddingHorizontal: theme.spacing[5]')
    expect(frame).toContain('<Button label={action.label} disabled={action.disabled} onPress={action.onPress} />')
    expect(body).toContain('qs.listLabel && (docField ||')
    const list = read('shared/components/recent-list.tsx')
    expect(list).toContain('gap = 0, moreGap = 0')
    expect(list).toContain('style={styles.gap(moreGap)}')
  })
})
