import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { profilePath } from '@/shared/navigation/routes'
import Avatar from './avatar'
import Row from './row'
import type { FollowerRowProps } from '../types'

const FollowerRow = ({ p }: FollowerRowProps) => (
  <Row label={p.displayName} onPress={() => router.push(profilePath(p.userId))}>
    <Avatar name={p.displayName} url={p.avatarUrl} />
    <View style={styles.text}>
      <Text v="b1" weight="700">
        {p.displayName}
      </Text>
      <Text v="c1" color="t3" numberOfLines={1}>
        {p.headline}
      </Text>
    </View>
  </Row>
)

const styles = StyleSheet.create(() => ({ text: { flex: 1 } }))

export default FollowerRow
