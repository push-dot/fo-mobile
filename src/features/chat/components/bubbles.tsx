import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { bubbleChipFill, bubbleFill } from '@/theme'
import { BUBBLES_LAYOUT } from '../constants'
import type { UserBubbleViewProps } from '../types'

const UserBubbleView = ({ children, attachment, minWidth }: UserBubbleViewProps) => {
  return (
    <View style={styles.bubble(minWidth)}>
      {children}
      {attachment ? (
        <View style={styles.chip}>
          <Icon name="pdf" size={BUBBLES_LAYOUT.pdfIconSize} color="t2" />
          <Text v="c1" weight="600" numberOfLines={1} style={styles.chipText}>
            {displayName(attachment)}
          </Text>
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  bubble: (minWidth?: number) => ({ paddingVertical: BUBBLES_LAYOUT.bubblePaddingVertical, paddingHorizontal: BUBBLES_LAYOUT.bubblePaddingHorizontal, borderRadius: theme.radius.lg, borderBottomRightRadius: theme.radius.xs, backgroundColor: bubbleFill[theme.mode], minWidth }),
  chipText: { lineHeight: BUBBLES_LAYOUT.chipTextLineHeight, flexShrink: 1 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: BUBBLES_LAYOUT.chipGap, marginTop: theme.spacing[2], paddingVertical: theme.spacing[2], paddingHorizontal: BUBBLES_LAYOUT.chipPaddingHorizontal, borderRadius: theme.radius.sm, backgroundColor: bubbleChipFill[theme.mode] },
}))

export default UserBubbleView
