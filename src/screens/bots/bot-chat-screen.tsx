import { useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BotChatOpened } from '@/features/chat'
import { XlBoardChrome } from '@/shared/components'
import { firstParam } from '@/shared/utils'
import type { BotChatParams } from './types'

const BotChatScreen = () => {
  const address = firstParam(useLocalSearchParams<BotChatParams>().botId) ?? ''
  const [tryN, setTryN] = useState(0)
  return (
    <XlBoardChrome>
      <View style={styles.screen}>
        <BotChatOpened key={`${address}:${tryN}`} address={address} onRetry={() => setTryN((n) => n + 1)} />
      </View>
    </XlBoardChrome>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
}))

export default BotChatScreen
