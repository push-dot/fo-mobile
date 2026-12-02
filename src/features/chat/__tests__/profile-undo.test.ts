import type { StreamEvent } from '@push/api-client'
import { describe, expect, it, vi } from 'vitest'
import { applyEvent, emptyChat } from '../utils/reducer'
import { mapEvent } from '../api/schemas'
import { PROFILE_SAVED } from '../constants'
import { PROFILE_UNDO_TEXT } from './constants'
import type { ToolEvent } from './types'

vi.mock('@/features/my', () => ({}))

const tool = (patch: Partial<ToolEvent> = {}): StreamEvent => ({
  type: 'tool',
  name: 'update_my_profile',
  state: 'ok',
  summary: PROFILE_UNDO_TEXT.editingProfile,
  result: { headline: PROFILE_UNDO_TEXT.senior, changeId: 'c1' },
  ...patch,
})

describe('profile undo from the thread data', () => {
  it('draws the undo line from the changeId on the tool line, live or reopened', () => {
    const events = mapEvent(tool())
    expect(events.map((e) => e.type)).toEqual(['tool', 'agentText'])
    expect(events[1]).toMatchObject({ type: 'agentText', id: 'undo-c1', text: PROFILE_SAVED, undo: 'c1' })
  })

  it('draws nothing for a run that changed nothing, failed, or is another tool', () => {
    expect(mapEvent(tool({ result: { headline: PROFILE_UNDO_TEXT.senior } })).map((e) => e.type)).toEqual(['tool'])
    expect(mapEvent(tool({ state: 'err', result: { error: 'x', changeId: 'c1' } })).map((e) => e.type)).toEqual(['tool'])
    expect(mapEvent(tool({ name: 'bookmark_posting' })).map((e) => e.type)).toEqual(['tool'])
  })

  it('does not grow the undo line with the reply that follows', () => {
    let s = emptyChat
    for (const e of [...mapEvent(tool()), { type: 'token' as const, text: PROFILE_UNDO_TEXT.changed }]) s = applyEvent(s, e)
    expect(s.items.filter((x) => x.type === 'agentText').map((x) => (x.type === 'agentText' ? x.text : ''))).toEqual([PROFILE_SAVED, PROFILE_UNDO_TEXT.changed])
  })
})
