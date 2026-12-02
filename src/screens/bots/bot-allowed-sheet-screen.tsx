import { router, useLocalSearchParams } from 'expo-router'
import { BotAllowedSheet, botAddressParam } from '@/features/bots'
import type { BotIdParams } from '@/shared/navigation/types'

const BotAllowedSheetScreen = () => {
  const { botId } = useLocalSearchParams<BotIdParams>()
  const address = botAddressParam(botId)
  return <BotAllowedSheet address={address} onClose={() => router.back()} />
}

export default BotAllowedSheetScreen
