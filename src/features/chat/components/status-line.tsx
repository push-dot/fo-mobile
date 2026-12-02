import { useContext, useEffect, useState } from 'react'
import { STATUS_TICK_MS } from '../constants'
import { statusLineView } from '../utils/status-line'
import StatusLineRow from './status-line-row'
import type { StatusLineProps } from '../types'
import { ChatBotColor } from '../hooks'

const StatusLine = ({ line, color }: StatusLineProps) => {
  const room = useContext(ChatBotColor)
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), STATUS_TICK_MS)
    return () => clearInterval(timer)
  }, [])
  return <StatusLineRow view={statusLineView(line, now)} color={color ?? room} />
}

export default StatusLine
