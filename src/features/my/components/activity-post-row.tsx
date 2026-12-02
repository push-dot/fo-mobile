import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { postPath } from '@/shared/navigation/routes'
import { ACTIVITY_COPY, POST_CATEGORIES, ACTIVITY_POST_ROW_LAYOUT } from '../constants'
import { postedAt } from '../utils'
import type { ActivityPostRowProps } from '../types'

const ActivityPostRow = ({ p }: ActivityPostRowProps) => (
  <Pressable accessibilityRole="button" onPress={() => router.push(postPath(p.id))} style={({ pressed }) => [styles.post, pressed && styles.pressed]}>
    <Text v="c2" color="t3">
      {POST_CATEGORIES.find((k) => k.key === p.category)?.label} · {postedAt(p.createdAt, new Date())}
    </Text>
    <Text v="b1" weight="700" numberOfLines={1}>
      {p.title}
    </Text>
    <View style={styles.stats}>
      <View style={styles.stat}>
        <Icon name="chat" size={ACTIVITY_POST_ROW_LAYOUT.chatIconSize} color="t3" />
        <Text v="c1" color="t3">
          {ACTIVITY_COPY.comments} {p.commentCount}
        </Text>
      </View>
      <Text v="c1" color="t3">
        {ACTIVITY_COPY.views} {p.viewCount}
      </Text>
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  post: {
    gap: theme.spacing[1],
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[5],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.line,
    backgroundColor: 'transparent',
  },
  pressed: { backgroundColor: theme.colors.fill },
  stats: { flexDirection: 'row', gap: theme.spacing[3] },
  stat: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
}))

export default ActivityPostRow
