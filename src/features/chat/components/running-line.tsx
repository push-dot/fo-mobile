import { useChatWorking } from '../hooks'
import StatusRow from './status-row'
import type { RunningLineProps } from '../types'

const RunningLine = ({ chatId, color }: RunningLineProps) => {
  const working = useChatWorking(chatId)
  return working ? <StatusRow verbs={working.verbs} startedAt={working.startedAt} color={color} /> : null
}

export default RunningLine
