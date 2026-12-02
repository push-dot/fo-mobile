import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { headerInset } from './header-inset'

describe('headerInset', () => {
  it('pads a back-button header 12 on iOS and 8 on Android, a close-button sheet header 20', () => {
    expect(headerInset(true, true)).toBe(12)
    expect(headerInset(false, true)).toBe(8)
    expect(headerInset(true, false)).toBe(20)
    expect(headerInset(false, false)).toBe(20)
  })
})

describe('PageModal nav prop', () => {
  const read = (f: string) => readFileSync(path.join(import.meta.dirname, f), 'utf8')

  it('picks the nav inset from an explicit prop, not from `left`', () => {
    expect(read('../components/page-modal.tsx')).toContain('headerInset(ios, !!nav)')
    expect(read('../components/page-modal.tsx')).not.toContain('left != null')
  })

  it('marks only the full-screen plan page as nav; pages inside the account sheet keep the sheet inset', () => {
    expect(read('../components/plan-page.tsx')).toContain('nav={!inSheet}')
    expect(read('../components/usage-page.tsx')).not.toMatch(/\bnav\b/)
    expect(read('../components/memories-page.tsx')).not.toMatch(/\bnav\b/)
  })

  it('draws the material picker as a regular modal whose list stops at the shared sheet max height', () => {
    const picker = readFileSync(path.join(import.meta.dirname, '../../../screens/chat/material-picker-screen.tsx'), 'utf8')
    expect(picker).toMatch(/<Sheet\b/)
    expect(picker).toContain('useSheetScrollMax()')
    expect(read('../constants.ts')).toContain('PAGE_MODAL_SHEET = { top: 17, header: 52, side: 16, bottom: 4 }')
  })
})
