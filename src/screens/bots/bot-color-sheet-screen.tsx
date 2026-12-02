import { router, useLocalSearchParams } from 'expo-router'
import { BotColorSheet, botAddressParam, useBot } from '@/features/bots'
import type { BotIdParams } from '@/shared/navigation/types'

const BotColorSheetScreen = () => {
  const { botId } = useLocalSearchParams<BotIdParams>()
  const address = botAddressParam(botId)
  const { data } = useBot(address)
  if (!data || data.kind !== 'company') return null
  return <BotColorSheet bot={data} onClose={() => router.back()} />
}

export default BotColorSheetScreen
