import { XlBoardChrome } from '@/shared/components'
import type { BotNewProps } from '../../types'
import BotNewForm from './bot-new-form'

const BotNewSheet = (props: BotNewProps) => (
  <XlBoardChrome>
    <BotNewForm {...props} />
  </XlBoardChrome>
)

export default BotNewSheet
