import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { mascotPalette } from '@/theme/mascot'
import type { BotColor, ColorRowProps } from '../../types'
import { colorA11y } from '../../utils'
import { COLOR_ROW_DOT, COLOR_ROW_RING, COLOR_ROW_GAP, COLOR_ROW_LAYOUT } from '../../constants'

const ColorRow = ({ colors, start, picked, onPick }: ColorRowProps) => (
  <View style={styles.row}>
    {colors.map((color, index) => {
      const on = color === picked
      return (
        <Pressable
          key={color}
          accessibilityRole="radio"
          accessibilityState={{ selected: on }}
          accessibilityLabel={colorA11y(start + index)}
          onPress={() => onPick(color)}
          style={styles.hit}
        >
          <View style={[styles.ring, on && styles.ringOn]}>
            <View style={styles.dot(color)} />
          </View>
        </Pressable>
      )
    })}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', justifyContent: 'center', gap: COLOR_ROW_LAYOUT.rowGap },
  hit: { width: COLOR_ROW_LAYOUT.hitWidth, height: COLOR_ROW_LAYOUT.hitHeight, alignItems: 'center', justifyContent: 'center' },
  ring: { padding: COLOR_ROW_GAP + COLOR_ROW_RING, borderWidth: 0, borderColor: theme.colors.t1, borderRadius: theme.radius.pill, backgroundColor: 'transparent' },
  ringOn: { padding: COLOR_ROW_GAP, borderWidth: COLOR_ROW_RING, backgroundColor: theme.colors.bg },
  dot: (color: BotColor) => ({ width: COLOR_ROW_DOT, height: COLOR_ROW_DOT, borderRadius: COLOR_ROW_DOT / 2, backgroundColor: mascotPalette(color, theme.mode).body }),
}))

export default ColorRow
