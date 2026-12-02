import { AWAITING_TEXT } from '../../constants'
import { useQuickStartChip } from '../../hooks'
import type { BotChatAboveProps } from '../../types'
import AwaitingRow from '../awaiting-row'
import QuickStartRow from '../quick-start-row'

const BotChatAbove = ({ id, awaiting, color, kind, showQuickStarts }: BotChatAboveProps) => {
  const onChip = useQuickStartChip(id)
  if (awaiting) return <AwaitingRow text={AWAITING_TEXT[awaiting]} color={color} />
  if (showQuickStarts && kind) return <QuickStartRow kind={kind} onChip={onChip} />
  return null
}

export default BotChatAbove
