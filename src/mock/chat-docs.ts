import type { ChatDoc } from '@/features/chat'
import { RESUME } from './bot-scripts/runs'
import { MOCK_CHAT_DOCS, MOCK_CHAT_TIME } from './constants'

export const docs: ChatDoc[] = [
  { id: 'd1', fileName: RESUME, size: MOCK_CHAT_DOCS.resume.size, createdAt: MOCK_CHAT_DOCS.resume.createdAt },
  { id: 'd2', fileName: MOCK_CHAT_DOCS.career.fileName, size: MOCK_CHAT_DOCS.career.size, createdAt: MOCK_CHAT_DOCS.career.createdAt },
  { id: 'd3', fileName: MOCK_CHAT_DOCS.portfolio.fileName, size: MOCK_CHAT_DOCS.portfolio.size, createdAt: MOCK_CHAT_DOCS.portfolio.createdAt },
  { id: 'd4', fileName: MOCK_CHAT_DOCS.tailored.fileName, size: MOCK_CHAT_DOCS.tailored.size, createdAt: new Date(Date.now() - MOCK_CHAT_DOCS.tailored.agoMin * MOCK_CHAT_TIME.minuteMs).toISOString(), aiMade: true },
]
export const removeChatDoc = (id: string) => {
  const i = docs.findIndex((d) => d.id === id)
  if (i >= 0) docs.splice(i, 1)
}
