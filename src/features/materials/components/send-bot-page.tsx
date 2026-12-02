import { useMaterialDetail } from '../api/hooks'
import { SEND_PICK_HINT } from '../constants'
import { useSendMaterial } from '../hooks'
import type { SendBotPageProps } from '../types'
import { toAttachment } from '../utils/material-row'
import BotPickSheet from './bot-pick-sheet'

const SendBotPage = ({ kind, id }: SendBotPageProps) => {
  const material = useMaterialDetail(kind, id).data?.material
  const { sendToBot } = useSendMaterial()
  const attachment = material ? toAttachment(material) : null
  return <BotPickSheet title={SEND_PICK_HINT} subtitle={attachment?.title} onPick={attachment ? (bot) => sendToBot(bot, attachment) : null} />
}

export default SendBotPage
