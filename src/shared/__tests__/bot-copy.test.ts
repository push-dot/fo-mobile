import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { OLD, SHORT, leftovers, rename, renameCopy } from '@scripts/bot-copy.mjs'
import { TEST_COPY } from './constants'

describe('Bot copy', () => {
  it.each([
    [`${OLD}${TEST_COPY.toAlignTail}`, TEST_COPY.botToAlign],
    [`${OLD}${TEST_COPY.howRunTail}`, TEST_COPY.botHowRun],
    [`${OLD}${TEST_COPY.mustEnableTail}`, TEST_COPY.botMustEnable],
    [`${OLD}${TEST_COPY.restingTail}`, TEST_COPY.botResting],
    [`${OLD}${TEST_COPY.chatTail}`, TEST_COPY.botChat],
    [`${OLD}${TEST_COPY.workDoneTail}`, TEST_COPY.botWorkDone],
    [`${OLD}${TEST_COPY.writeInTail}`, TEST_COPY.botWriteIn],
    [`${OLD}${TEST_COPY.readsTail}${OLD}${TEST_COPY.fixesTail}`, TEST_COPY.botReadsFixes],
    [`${SHORT}${TEST_COPY.shortHowRunTail}`, TEST_COPY.botHowRun],
    [`${SHORT}${TEST_COPY.shortFixTail}`, TEST_COPY.botFix],
    [TEST_COPY.robotVacuum, TEST_COPY.robotVacuum],
    [TEST_COPY.aiCareer, TEST_COPY.aiCareer],
  ])('%s reads %s', (before, after) => {
    expect(renameCopy(before)).toBe(after)
  })

  it('rewrites src once and then finds nothing to do', () => {
    const app = mkdtempSync(join(tmpdir(), 'bot-copy-'))
    try {
      mkdirSync(join(app, 'src/features'), { recursive: true })
      writeFileSync(join(app, 'src/features/copy.ts'), `export const A = '${OLD}${TEST_COPY.fixTail}'\nexport const B = '${TEST_COPY.original}'\n`)

      expect(leftovers(app)).toEqual([
        `src/features/copy.ts:1: export const A = '${OLD}${TEST_COPY.fixTail}'`,
      ])
      expect(rename(app)).toEqual(['src/features/copy.ts'])
      expect(readFileSync(join(app, 'src/features/copy.ts'), 'utf8')).toBe(
        `export const A = '${TEST_COPY.botFix}'\nexport const B = '${TEST_COPY.original}'\n`,
      )
      expect(leftovers(app)).toEqual([])
      expect(rename(app)).toEqual([])
    } finally {
      rmSync(app, { recursive: true, force: true })
    }
  })

  it('is gone from the app source', () => {
    expect(leftovers()).toEqual([])
  })
})
