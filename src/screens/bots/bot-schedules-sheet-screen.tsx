import { useLocalSearchParams } from 'expo-router'
import { BotSchedulesSheet, type BotId } from '@/features/bots'
import type { BotIdParams } from '@/shared/navigation/types'

const BotSchedulesSheetScreen = () => {
  const { botId } = useLocalSearchParams<BotIdParams>()
  return <BotSchedulesSheet botId={botId as BotId} />
}

export default BotSchedulesSheetScreen
