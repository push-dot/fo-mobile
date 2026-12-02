import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { onAccent } from '@/theme'
import { useFollowToggle } from '../api/hooks'
import { FOLLOW_COPY, PERSON_ROW_LAYOUT } from '../constants'
import { followingProfilePath } from '../utils'
import Avatar from './avatar'
import Row from './row'
import type { PersonRowProps } from '../types'

const PersonRow = ({ p, known }: PersonRowProps) => {
  const [picked, setPicked] = useState<boolean>()
  const following = picked ?? known
  const toggle = useFollowToggle(p.userId, setPicked)
  return (
    <Row label={p.displayName} onPress={() => router.push(followingProfilePath(p.userId))}>
      <Avatar name={p.displayName} url={p.avatarUrl} />
      <View style={styles.body}>
        <Text v="b1" weight="700">
          {p.displayName}
        </Text>
        <Text v="c1" color="t3" numberOfLines={1}>
          {p.headline}
        </Text>
      </View>
      {following === undefined ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: following }}
          onPress={() => toggle.mutate(!following)}
          hitSlop={PERSON_ROW_LAYOUT.pressableHitSlop}
          style={[styles.follow, following && styles.followOn]}
        >
          <Text v="c1" weight="700" style={[styles.followLabel, following && styles.followLabelOn]}>
            {following ? FOLLOW_COPY.following : FOLLOW_COPY.follow}
          </Text>
        </Pressable>
      )}
    </Row>
  )
}

const styles = StyleSheet.create((theme) => ({
  body: { flex: 1, minWidth: 0 },
  follow: {
    height: PERSON_ROW_LAYOUT.followHeight,
    borderRadius: theme.radius.chip,
    paddingHorizontal: theme.spacing[4],
    justifyContent: 'center',
    backgroundColor: theme.colors.ac,
  },
  followOn: { backgroundColor: theme.colors.fill },
  followLabel: { fontSize: PERSON_ROW_LAYOUT.followLabelFontSize, color: onAccent },
  followLabelOn: { color: theme.colors.t1 },
}))

export default PersonRow
