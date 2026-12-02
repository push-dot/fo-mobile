import { router } from 'expo-router'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { BOT_LINK_LAYOUT } from '../../constants'
import type { BotLinkProps } from '../../types'

const BotLink = ({ label, route, tail }: BotLinkProps) => (
  <Pressable accessibilityRole="link" onPress={() => router.push(route as never)}>
    <Text v="c1" color="t3" style={styles.small}>
      <Text v="c1" color="t3" style={[styles.small, styles.underline]}>
        {label}
      </Text>
      {tail}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create({
  small: { fontSize: BOT_LINK_LAYOUT.smallFontSize, lineHeight: BOT_LINK_LAYOUT.smallLineHeight },
  underline: { textDecorationLine: 'underline' },
})

export default BotLink
