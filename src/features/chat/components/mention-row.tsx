import { brandColor } from '@push/shared'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { MENTION_MARK_SIZE, MENTION_ROW_LAYOUT } from '../constants'
import { mentionRowLabel } from '../utils/copy'
import Mark from './mark'
import type { MentionRowProps } from '../types'

const MentionRow = ({ group, item, first, onPick }: MentionRowProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={mentionRowLabel(group, item.title)} onPress={() => onPick(item)} style={({ pressed }) => [styles.item, (first || pressed) && styles.itemOn]}>
    {item.kind === 'job' ? <Mark text={item.tag ?? ''} color={brandColor(item.tag ?? '')} size={MENTION_MARK_SIZE} /> : null}
    <View style={styles.text}>
      <Text v="b2" weight="600" numberOfLines={1} style={styles.line}>
        {item.title}
      </Text>
      {item.sub ? (
        <Text v="c2" color="t3" weight={first ? '700' : '400'} numberOfLines={1} style={styles.line}>
          {item.sub}
        </Text>
      ) : null}
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  item: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: MENTION_ROW_LAYOUT.itemPadding, borderRadius: theme.radius.sm, backgroundColor: 'transparent' },
  itemOn: { backgroundColor: theme.colors.fill },
  text: { flex: 1, minWidth: 0 },
  line: { lineHeight: MENTION_ROW_LAYOUT.lineLineHeight },
}))

export default MentionRow
