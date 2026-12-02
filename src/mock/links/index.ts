import { Linking } from 'react-native'
import { setRules } from '../server'
import type { MockFlag, MockPattern, Rule } from '../types'
import { ACCOUNT_LATE_FLAGS } from './account'
import { BOT_FLAGS, BOT_PATTERNS, MATERIAL_PATTERNS } from './bots'
import { CHAT_FLAGS, CHAT_PATTERNS, runLateAnswer, runScripts } from './chat'
import { FILE_FLAGS } from './files'
import { FEED_FLAGS, HOME_LATE_FLAGS } from './home'
import { ME_LATE_FLAGS } from './me'
import { RESET_FLAGS } from './reset'
import { WEB_FLAGS } from './web'

const FLAGS: readonly MockFlag[] = [...FEED_FLAGS, ...FILE_FLAGS, ...CHAT_FLAGS, ...WEB_FLAGS, ...RESET_FLAGS, ...BOT_FLAGS]

const PATTERNS: readonly MockPattern[] = [...BOT_PATTERNS, ...CHAT_PATTERNS, ...MATERIAL_PATTERNS]

const LATE_FLAGS: readonly MockFlag[] = [...HOME_LATE_FLAGS, ...ME_LATE_FLAGS, ...ACCOUNT_LATE_FLAGS]

const toRule = (spec: string): Rule | null => {
  const [kind, method, ...path] = spec.split(':')
  if (kind !== 'hang' && kind !== 'fail' && kind !== 'empty') return null
  return { kind, method: method!, re: new RegExp(`^${path.join(':')}`) }
}

const runFlags = (specs: string[], flags: readonly MockFlag[]) => flags.forEach(([flag, apply]) => specs.includes(flag) && apply())

const runPatterns = (spec: string) => {
  PATTERNS.forEach(([re, apply]) => {
    const m = re.exec(spec)
    if (m) apply(m)
  })
  runLateAnswer(spec)
}

export const listenMockLinks = () =>
  Linking.addEventListener('url', ({ url }) => {
    const specs = decodeURIComponent(/[?&]mock=([^&#]*)/.exec(url)?.[1] ?? '').split(',').filter(Boolean)
    runFlags(specs, FLAGS)
    specs.forEach(runPatterns)
    runFlags(specs, LATE_FLAGS)
    runScripts(specs)
    const next = specs.flatMap((s) => toRule(s) ?? [])
    if (next.length) setRules(next)
  })
