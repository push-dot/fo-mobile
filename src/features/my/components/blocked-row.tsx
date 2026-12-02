import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { BLOCKED_AVATAR, BLOCKED_COPY, BLOCKED_ROW_HEIGHT, UNBLOCK_HEIGHT } from '../constants'
import { useUnblock } from '../hooks'
import { blockedLine } from '../utils'
import Avatar from './avatar'
import type { BlockedRowProps } from '../types'

const BlockedRow = ({ b }: BlockedRowProps) => {
  const unblock = useUnblock()
  return (
    <View style={styles.row}>
      <Avatar name={b.user.displayName} size={BLOCKED_AVATAR} />
      <View style={styles.rowText}>
        <Text v="b1" numberOfLines={1}>
          {b.user.displayName}
        </Text>
        <Text v="c1" color="t3" numberOfLines={1}>
          {blockedLine(b, new Date())}
        </Text>
      </View>
      <Button
        label={BLOCKED_COPY.unblock}
        size="sm"
        weight="600"
        disabled={unblock.isPending}
        style={styles.unblock}
        onPress={() => unblock.mutate(b.user.id)}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { minHeight: BLOCKED_ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  rowText: { flex: 1, minWidth: 0 },
  unblock: { height: UNBLOCK_HEIGHT, minHeight: UNBLOCK_HEIGHT, borderRadius: UNBLOCK_HEIGHT / 2, alignSelf: 'center', flexShrink: 0 },
}))

export default BlockedRow
