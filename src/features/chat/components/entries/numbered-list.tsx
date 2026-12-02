import { useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { botTextMax } from '../../utils/bubble'
import { NUMBER_COL, NUMBERED_LIST_LAYOUT } from '../../constants'
import NumberMark from './number-mark'
import Rich from './rich'
import type { NumberedListProps } from '../../types'

const NumberedList = ({ items, markId, hitsBefore }: NumberedListProps) => {
  const textMax = botTextMax(useWindowDimensions().width, NUMBER_COL)
  return (
    <View style={styles.numbered}>
      {items.map((line, n) => (
        <View key={n} style={styles.row}>
          <NumberMark n={n + 1} />
          <Rich v="b1" text={line} markId={markId} hitsBefore={hitsBefore?.[n]} style={styles.item(textMax)} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  item: (maxWidth: number) => ({ flexShrink: 1, maxWidth }),
  numbered: { gap: NUMBERED_LIST_LAYOUT.numberedGap, marginTop: NUMBERED_LIST_LAYOUT.numberedMarginTop },
  row: { flexDirection: 'row' },
})

export default NumberedList
