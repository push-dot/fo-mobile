import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { PAPER_SHEET, PAPER_BARS_LAYOUT } from '../constants'
import type { PaperBarsProps } from '../types'

const PaperBars = ({ widths }: PaperBarsProps) => widths.map((w) => <View key={w} style={styles.bar(w)} />)

const styles = StyleSheet.create(() => ({
  bar: (w: number) => ({ width: `${w}%`, height: PAPER_BARS_LAYOUT.barHeight, borderRadius: PAPER_BARS_LAYOUT.barBorderRadius, backgroundColor: PAPER_SHEET.deco, opacity: PAPER_BARS_LAYOUT.barOpacity }),
}))

export default PaperBars
