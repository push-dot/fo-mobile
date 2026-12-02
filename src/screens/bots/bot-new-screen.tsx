import { router, useLocalSearchParams } from 'expo-router'
import { BotNewSheet } from '@/features/bots'
import { askConsentThen } from '@/features/chat'
import { firstParam } from '@/shared/utils'
import { accountPath, botChatPath } from '@/shared/navigation/routes'
import type { PostingParams } from '@/shared/navigation/types'

const BotNewScreen = () => {
  const postingId = firstParam(useLocalSearchParams<PostingParams>().posting)
  return (
    <BotNewSheet
      postingId={postingId}
      onClose={() => router.back()}
      onOpenBot={(id) => router.replace(botChatPath(id))}
      onUpgrade={() => router.push(accountPath('plan'))}
      onConsentRequired={askConsentThen}
    />
  )
}

export default BotNewScreen
