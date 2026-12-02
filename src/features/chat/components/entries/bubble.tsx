import { View, useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BUBBLE_PAD_X, BUBBLE_LAYOUT } from '../../constants'
import { botBubbleMax } from '../../utils/bubble'
import Appear from '../motion'
import type { BubbleProps } from '../../types'

const Bubble = ({ children, gap = BUBBLE_LAYOUT.defaultGap, wide }: BubbleProps) => {
  const maxWidth = botBubbleMax(useWindowDimensions().width)
  return (
    <Appear kind="bubble" style={styles.appear(maxWidth, !!wide)}>
      <View style={styles.bubble(maxWidth, gap)}>
        {children}
      </View>
    </Appear>
  )
}

const styles = StyleSheet.create((theme) => ({
  appear: (maxWidth: number, wide: boolean) => ({ alignSelf: 'flex-start', maxWidth, ...(wide ? { width: maxWidth } : null) }),
  bubble: (maxWidth: number, gap: number) => ({ maxWidth, gap, paddingVertical: BUBBLE_LAYOUT.bubblePaddingVertical, paddingHorizontal: BUBBLE_PAD_X, borderRadius: theme.radius.lg, borderBottomLeftRadius: theme.radius.xs, backgroundColor: theme.colors.fill }),
}))

export default Bubble
