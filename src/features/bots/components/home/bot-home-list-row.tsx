import { useViewability } from '@legendapp/list/react-native'
import { useState } from 'react'
import { FIRST_SCREEN } from '../../constants'
import type { BotHomeListRowProps, RowViewability } from '../../types'
import { botRow, homeMenuActions } from '../../utils'
import BotHomeRow from './bot-home-row'

const BotHomeListRow = ({ bot, activity, now, chrome, index, onMenu, onOpen }: BotHomeListRowProps) => {
  const [seen, setSeen] = useState<RowViewability | null>(null)
  useViewability((token) => setSeen({ id: token.key, viewable: token.isViewable }))
  const viewable = seen?.id === bot.id ? seen.viewable : null
  return (
    <BotHomeRow
      row={botRow(bot, activity, now)}
      chrome={chrome}
      index={index}
      held={viewable === null ? index >= FIRST_SCREEN : !viewable}
      actions={homeMenuActions(bot, onMenu)}
      onPress={() => onOpen(bot)}
    />
  )
}

export default BotHomeListRow
