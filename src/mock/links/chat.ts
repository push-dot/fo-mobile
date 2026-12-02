import { DESIGN_SOURCES, emptyBot, fixtureOf, seedThread } from '../bots'
import { setAccount } from '../chat'
import { holdMockStop, mockChatEngine, nextMockStep, showChatFrom } from '../chat-transport'
import { LINK_COPY, MOCK_RUN_PREFIX } from '../constants'
import { lateSpec } from '../late-spec'
import type { MockFlag, MockFromType, MockPattern, MockSeedKind } from '../types'

const botId = (name: string) => fixtureOf(name)?.bot.id ?? name

const lateAnswer = (name: string) => {
  const id = botId(name)
  const text = LINK_COPY.lateAnswer
  mockChatEngine()?.edit(id, (current) => ({ ...current, items: [...current.items, { type: 'agentText', id: `late-${current.items.length}`, text, sources: DESIGN_SOURCES }] }))
}

export const CHAT_FLAGS: readonly MockFlag[] = [
  ['step-next', nextMockStep],
  ['stop-hold', holdMockStop],
]

export const CHAT_PATTERNS: readonly MockPattern[] = [
  [
    /^bot:(.+):empty$/,
    (m) => {
      emptyBot(m[1]!)
      mockChatEngine()?.dropRun(botId(m[1]!))
      mockChatEngine()?.forget(botId(m[1]!))
    },
  ],
  [/^bot:(.+):reload$/, (m) => mockChatEngine()?.forget(botId(m[1]!))],
  [
    /^bot:(.+):from:(user|notice|todo|agentText|fit)(?::(\d+|last))?$/,
    (m) => showChatFrom(botId(m[1]!), m[2] === 'todo' || m[2] === 'fit' ? 'surface' : (m[2] as MockFromType), m[3] === 'last' ? 'last' : Number(m[3] ?? 1)),
  ],
  [
    /^bot:(.+):(thread|done|resume|sent)$/,
    (m) => {
      seedThread(m[1]!, m[2] as MockSeedKind)
      mockChatEngine()?.forget(botId(m[1]!))
    },
  ],
]

export const runLateAnswer = (spec: string) => {
  const late = lateSpec(spec)
  if (late) setTimeout(() => lateAnswer(late.bot), late.delayMs)
}

export const runScripts = (specs: string[]) => {
  const run = specs.find((s) => s.startsWith(MOCK_RUN_PREFIX.run))
  const once = specs.find((s) => s.startsWith(MOCK_RUN_PREFIX.once))
  if (run) setAccount({ run: run.slice(MOCK_RUN_PREFIX.run.length), once: false })
  if (once) setAccount({ run: once.slice(MOCK_RUN_PREFIX.once.length), once: true })
}
