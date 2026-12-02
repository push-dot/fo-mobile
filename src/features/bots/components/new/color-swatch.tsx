import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { MASCOT_PALETTES } from '@/theme/constants'
import type { BotColor, ColorSwatchProps } from '../../types'
import { colorA11y } from '../../utils'
import { SWATCH_SIZE, SWATCH_DOT, SWATCH_RING, COLOR_SWATCH_LAYOUT } from '../../constants'

const ColorSwatch = ({ name, index, on, onPick }: ColorSwatchProps) => (
  <Pressable accessibilityRole="radio" accessibilityLabel={colorA11y(index)} accessibilityState={{ selected: on }} onPress={() => onPick(name)} style={styles.swatch}>
    <View style={[styles.ring, on && styles.ringOn]}>
      <View style={styles.dot(name)} />
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  swatch: { width: SWATCH_SIZE, height: SWATCH_SIZE, alignItems: 'center', justifyContent: 'center' },
  ring: { width: SWATCH_RING, height: SWATCH_RING, borderRadius: SWATCH_RING / 2, borderWidth: 0, borderColor: theme.colors.t1, alignItems: 'center', justifyContent: 'center' },
  ringOn: { borderWidth: COLOR_SWATCH_LAYOUT.ringOnBorderWidth },
  dot: (name: BotColor) => ({ width: SWATCH_DOT, height: SWATCH_DOT, borderRadius: SWATCH_DOT / 2, backgroundColor: MASCOT_PALETTES[name].body }),
}))

export default ColorSwatch
