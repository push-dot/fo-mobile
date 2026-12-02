import type { ChatItem, NoticeFrame } from '../types'

export const noticeOf = (ev: NoticeFrame): ChatItem | null =>
  ev.text ? { type: 'notice', id: `notice-${ev.seq ?? ev.text}`, notice: { kind: 'failed', text: ev.text } } : null
