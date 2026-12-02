import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { OFFER_THREAD_COPY, THREAD_FAILED_LAYOUT } from '../constants'
import type { ThreadFailedProps } from '../types'
import { failedLine } from '../utils'
import ThreadBubble from './thread-bubble'

const ThreadFailed = ({ f, onRetry }: ThreadFailedProps) => {
  const line = failedLine(f)
  return (
    <View style={styles.failed}>
      <ThreadBubble body={f.body} mine faded />
      <View style={styles.failedRow}>
        <Text v="c2" weight="700" color="red">
          {OFFER_THREAD_COPY.failMark}
        </Text>
        <Text v="c2" color="red">
          {line.title}
        </Text>
        {line.retry ? (
          <Pressable accessibilityRole="button" accessibilityLabel={OFFER_THREAD_COPY.retry} hitSlop={THREAD_FAILED_LAYOUT.pressableHitSlop} onPress={onRetry}>
            <Icon name="retry" size={THREAD_FAILED_LAYOUT.retryIconSize} color="t2" />
          </Pressable>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  failed: { gap: theme.spacing[1] },
  failedRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: theme.spacing[2] },
}))

export default ThreadFailed
