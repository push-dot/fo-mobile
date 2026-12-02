import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { onAccent } from '@/theme'
import type { ThreadBubbleProps } from '../types'
import { clock, postingBubbleLabel } from '../utils'
import { THREAD_BUBBLE_LAYOUT } from '../constants'

const ThreadBubble = ({ body, at, mine, faded, onPress, posting }: ThreadBubbleProps) => (
  <View style={[styles.bubbleWrap, mine && styles.bubbleWrapMine]}>
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.bubble, mine && styles.bubbleMine, faded && styles.faded]}
    >
      <Text v="b2" style={[styles.bubbleText, mine && styles.bubbleTextMine]}>
        {body}
      </Text>
      {posting ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={postingBubbleLabel(posting.company, posting.title)}
          onPress={posting.onPress}
          style={styles.posting}
        >
          <View style={styles.postingText}>
            <Text v="b2" weight="700" numberOfLines={1}>
              {posting.title}
            </Text>
            <Text v="c1" color="t3" numberOfLines={1}>
              {posting.company}
            </Text>
          </View>
          <Icon name="chev" size={THREAD_BUBBLE_LAYOUT.chevIconSize} color="t3" />
          <View pointerEvents="none" style={styles.postingRing} />
        </Pressable>
      ) : null}
    </Pressable>
    {at ? (
      <Text v="c2" color="t3">
        {clock(at)}
      </Text>
    ) : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  bubbleWrap: { alignItems: 'flex-start', gap: theme.spacing[1] },
  bubbleWrapMine: { alignItems: 'flex-end' },
  bubble: {
    maxWidth: '82%',
    borderRadius: theme.radius.md,
    borderBottomLeftRadius: theme.radius.xs,
    borderBottomRightRadius: theme.radius.md,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    backgroundColor: theme.colors.bg2,
    opacity: 1,
  },
  bubbleMine: { borderBottomLeftRadius: theme.radius.md, borderBottomRightRadius: theme.radius.xs, backgroundColor: theme.colors.ac },
  faded: { opacity: THREAD_BUBBLE_LAYOUT.fadedOpacity },
  bubbleText: { color: theme.colors.t1 },
  bubbleTextMine: { color: onAccent },
  posting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THREAD_BUBBLE_LAYOUT.postingGap,
    marginTop: THREAD_BUBBLE_LAYOUT.postingMarginTop,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: THREAD_BUBBLE_LAYOUT.postingPaddingHorizontal,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg,
  },
  postingText: { flexShrink: 1, minWidth: 0 },
  postingRing: { ...StyleSheet.absoluteFillObject, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.line },
}))

export default ThreadBubble
