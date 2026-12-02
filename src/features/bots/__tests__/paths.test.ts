import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { accountPath, botChatPath, botPickPath, botProfilePath, materialDetailPath, materialPickerPath, materialsPath, ROUTES } from '@/shared/navigation/routes'
import type { BotId } from '../types'
import type { Push } from './types'
import { botChatAtPath, botColorPath, botNewPath } from '../constants'

const id = 'b1' as BotId

export const everyBuilderCompiles = (push: Push) => {
  push(ROUTES.botHome)
  push(botChatPath(id))
  push(botChatPath('push'))
  push(botChatAtPath(id, 'm1'))
  push(botProfilePath(id))
  push(botColorPath(id))
  push(botNewPath())
  push(botNewPath('p1'))
  push(botPickPath({ kind: 'file', id: 'f1' }))
  push(materialsPath())
  push(materialsPath(id))
  push(materialDetailPath('file', 'f1'))
  push(materialDetailPath('link', 'l1', id))
  push(ROUTES.materialLinkAdd)
  push(materialPickerPath(id))
  push(accountPath())
  push(accountPath('plan'))
  expectTypeOf<'/no-such-route'>().not.toExtend<Parameters<Push>[0]>()
  const widened = (page?: 'plan') => (page ? `/plan?page=${page}` : '/account')
  expectTypeOf(widened('plan')).not.toExtend<Parameters<Push>[0]>()
}

const STACK = join(__dirname, '../../../app/(app)/(stack)')
const layout = readFileSync(join(STACK, '_layout.tsx'), 'utf8')
const TAB_SHARED = join(STACK, '(tabs)/(bots,home,hub,my,social)')
const tabScreens = readFileSync(join(__dirname, '../../../screens/tabs/constants.ts'), 'utf8')

describe('bot and material routes', () => {
  it.each([
    [botChatPath(id), 'bots/[botId]/index', 'barInstant'],
    [botProfilePath(id), 'bots/[botId]/profile', 'plain'],
  ])('%s opens %s inside every tab stack', (_href, route, options) => {
    expect(existsSync(join(TAB_SHARED, `${route}.tsx`))).toBe(true)
    expect(tabScreens.split('\n').find((line) => line.includes(`['${route}',`))).toContain(options)
  })

  it.each([
    [botColorPath(id), 'bots/[botId]/color', '{sheetOptions(c)}'],
    [botNewPath('p1'), 'bots/new', '{modalOptions(c)}'],
    [botPickPath({ kind: 'file', id: 'f1' }), 'materials/pick', '{sheetOptions(c)}'],
    [materialsPath(id), 'materials/index', '{modalOptions(c)}'],
    [materialDetailPath('posting', 'p1'), 'materials/[kind]/[id]', '{sheetOptions(c)}'],
    [ROUTES.materialLinkAdd, 'materials/link-add', '{sheetOptions(c)}'],
    [materialPickerPath(id), 'material-picker', '{sheetOptions(c)}'],
    [accountPath(), 'account/index', '{modalOptions(c)}'],
    [accountPath('plan'), 'plan', '{fullPageOptions()}'],
  ])('%s opens %s', (_href, route, options) => {
    expect(existsSync(join(STACK, `${route}.tsx`))).toBe(true)
    expect(layout).toContain(`name="${route.replace(/^account\/index$/, 'account')}" options=${options}`)
  })

  it('carries what the next screen needs in the query', () => {
    expect(botNewPath('p1')).toBe('/bots/new?posting=p1')
    expect(botPickPath({ kind: 'link', id: 'l1' })).toBe('/materials/pick?kind=link&id=l1')
    expect(materialDetailPath('file', 'f1', id)).toBe('/materials/file/f1?for=b1')
    expect(materialPickerPath(id)).toBe('/material-picker?bot=b1')
  })
})
