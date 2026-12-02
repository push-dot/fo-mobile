import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { BOT_CHAT_COPY } from '../../constants'
import type { BotChatFailedProps } from '../../types'

const BotChatFailed = ({ onRetry }: BotChatFailedProps) => (
  <View style={styles.failed}>
    <Text v="c1" color="t2" style={styles.flex}>
      {BOT_CHAT_COPY.loadFailed}
    </Text>
    <Button label={BOT_CHAT_COPY.retry} size="sm" variant="secondary" onPress={onRetry} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  failed: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[5] },
}))

export default BotChatFailed
