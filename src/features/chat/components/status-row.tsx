import { lineFromWorking } from '../utils/status-line'
import StatusLine from './status-line'
import type { StatusRowProps } from '../types'

const StatusRow = ({ verbs, startedAt, color }: StatusRowProps) => <StatusLine line={lineFromWorking(verbs, new Date(startedAt))} color={color} />

export default StatusRow
