import { useState } from 'react'
import { awaitingLine } from '../utils/awaiting'
import StatusLine from './status-line'
import type { AwaitingRowProps } from '../types'

const AwaitingRow = ({ text, color }: AwaitingRowProps) => {
  const [since] = useState(() => new Date())
  return <StatusLine line={awaitingLine(text, since)} color={color} />
}

export default AwaitingRow
