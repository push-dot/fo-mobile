import { useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import Appear from '../motion'
import { BUBBLE_CHROME, QUEUED_LAYOUT } from '../../constants'
import { userBubbleMax } from '../../utils/bubble'
import type { QueuedProps } from '../../types'

const Queued = ({ text }: QueuedProps) => {
  const maxWidth = userBubbleMax(useWindowDimensions().width, BUBBLE_CHROME.queued)
  return (
    <Appear
      kind="bubble"
      style={styles.queued(maxWidth)}
    >
      <Icon name="clock" size={QUEUED_LAYOUT.clockIconSize} color="t2" />
      <Text v="c1" color="t2" style={[styles.small, styles.shrink]}>
        {text}
      </Text>
    </Appear>
  )
}

const styles = StyleSheet.create((theme) => ({
  small: { fontSize: QUEUED_LAYOUT.smallFontSize, lineHeight: QUEUED_LAYOUT.smallLineHeight },
  shrink: { flexShrink: 1 },
  queued: (maxWidth: number) => ({ alignSelf: 'flex-end', maxWidth, flexDirection: 'row', alignItems: 'center', gap: QUEUED_LAYOUT.queuedGap, paddingVertical: theme.spacing[2], paddingHorizontal: theme.spacing[3], borderRadius: QUEUED_LAYOUT.queuedBorderRadius, backgroundColor: theme.colors.fill }),
}))

export default Queued
