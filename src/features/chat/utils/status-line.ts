import { TIME_UNIT, STATUS_COPY, STOPPING_TEXT, STORED_THINKING, QUEUE_AHEAD_COPY, QUEUE_AHEAD_PATTERN, QUEUED_STATUS_TEXT, QUEUE_STATUS_PREFIX } from '../constants'
import type { LiveLine, RunNotice, NoticeBubble, StatusLineView, WorkingVerbs } from '../types'

export const formatElapsed = (seconds: number) => {
  const m = Math.floor(seconds / TIME_UNIT.secondsPerMinute)
  const sec = seconds % TIME_UNIT.secondsPerMinute
  return m ? `${m}${STATUS_COPY.min} ${sec}${STATUS_COPY.sec}` : `${sec}${STATUS_COPY.sec}`
}

const elapsedText = (since: Date, now: Date) => formatElapsed(Math.max(0, Math.floor((now.getTime() - since.getTime()) / TIME_UNIT.msPerSecond)))

const view = (mascot: StatusLineView['mascot'], tone: StatusLineView['tone'], text: string, tail: string | null, label = text, still = false): StatusLineView => ({
  mascot,
  ...(still ? { still } : null),
  tone,
  text,
  tail,
  accessibilityLabel: tail ? `${label} ${tail}` : label,
})

export const isStopping = (working: WorkingVerbs | null) => working?.verbs[0] === STOPPING_TEXT

export const statusLineView = (line: LiveLine, now: Date): StatusLineView => {
  if (line.kind === 'run' && line.phase === 'queued') return view('idle', 'neutral', line.ahead > 0 ? `${STATUS_COPY.queue}${QUEUE_AHEAD_COPY.head}${line.ahead}${QUEUE_AHEAD_COPY.tail}` : STATUS_COPY.queue, elapsedText(line.since, now))
  if (line.kind === 'run' && line.phase === 'thinking') return view('think', 'neutral', line.text, elapsedText(line.since, now))
  if (line.kind === 'run' && line.text === STOPPING_TEXT) return view('idle', 'quiet', line.text, null, line.text, true)
  if (line.kind === 'run') return view('work', 'neutral', line.text, elapsedText(line.since, now))
  return view('help', 'help', line.text, line.named ? null : elapsedText(line.since, now))
}

export const noticeBubble = (notice: RunNotice): NoticeBubble => {
  if (notice.kind === 'stopped') return { text: notice.resumable ? STATUS_COPY.stopResumable : STATUS_COPY.stopDropped }
  if (notice.kind === 'failed') return { text: notice.text }
  return { text: [STATUS_COPY.errorSentence, notice.reason && `${notice.reason.replace(/\.$/, '')}.`, STATUS_COPY.errorRetry].filter(Boolean).join(' ') }
}

export const lineFromWorking = (verbs: readonly string[], since: Date): LiveLine => {
  const text = verbs.find((verb) => verb.length > 0) ?? STATUS_COPY.think
  if (text === QUEUED_STATUS_TEXT || text.startsWith(QUEUE_STATUS_PREFIX)) {
    const ahead = Number(QUEUE_AHEAD_PATTERN.exec(text)?.[1] ?? 0)
    return { kind: 'run', phase: 'queued', since, ahead }
  }
  if (STORED_THINKING.has(text)) return { kind: 'run', phase: 'thinking', since, text: STATUS_COPY.think }
  return { kind: 'run', phase: 'working', since, text: text.replace(/…$/, '') }
}
