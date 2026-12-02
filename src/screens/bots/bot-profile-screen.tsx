import { useLocalSearchParams } from 'expo-router'
import { BotProfileView, botAddressParam } from '@/features/bots'
import type { BotIdParams } from '@/shared/navigation/types'

const BotProfileScreen = () => {
  const { botId } = useLocalSearchParams<BotIdParams>()
  const address = botAddressParam(botId)
  return <BotProfileView address={address} />
}

export default BotProfileScreen
