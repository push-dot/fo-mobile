import { CREATE_PICK_HINT } from '../constants'
import { useOpenBotChat } from '../hooks'
import BotPickSheet from './bot-pick-sheet'

const MaterialCreateBotPage = () => <BotPickSheet title={CREATE_PICK_HINT} onPick={useOpenBotChat()} />

export default MaterialCreateBotPage
