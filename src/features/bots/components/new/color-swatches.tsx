import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BOT_COLORS, COLOR_TITLE } from '../../constants'
import type { ColorSwatchesProps } from '../../types'
import ColorSwatch from './color-swatch'

const ColorSwatches = ({ color, onPick }: ColorSwatchesProps) => (
  <View accessibilityRole="radiogroup" accessibilityLabel={COLOR_TITLE} style={styles.swatches}>
    {BOT_COLORS.map((name, index) => (
      <ColorSwatch key={name} name={name} index={index} on={name === color} onPick={onPick} />
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  swatches: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: theme.spacing[2], rowGap: theme.spacing[1], paddingHorizontal: theme.spacing[4] },
}))

export default ColorSwatches
