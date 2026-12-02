import { router } from 'expo-router'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { BOT_SUB_LAYOUT } from '../../constants'
import type { BotSubProps } from '../../types'

const BotSub = ({ text, route }: BotSubProps) => (
  <Pressable accessibilityRole={route ? 'link' : 'text'} disabled={!route} onPress={() => router.push(route as never)}>
    <Text v="c1" color="t3" style={styles.small}>
      {text}
    </Text>
  </Pressable>
)

const styles = StyleSheet.create({
  small: { fontSize: BOT_SUB_LAYOUT.smallFontSize, lineHeight: BOT_SUB_LAYOUT.smallLineHeight },
})

export default BotSub
