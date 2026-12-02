import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { XL_LINE } from '../../constants'
import Rich from './rich'
import type { BotPlainListProps } from '../../types'

const BotPlainList = ({ items, markId, hitsBefore, xl }: BotPlainListProps) => (
  <View style={styles.list}>
    {items.map((line, n) => (
      <Rich key={n} v="b1" text={line} markId={markId} hitsBefore={hitsBefore[n]} style={xl ? styles.xlLine : undefined} allowFontScaling={xl ? false : undefined} />
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  list: { gap: theme.spacing[1], marginTop: theme.spacing[1] },
  xlLine: XL_LINE,
}))

export default BotPlainList
