import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { CHECK_GLYPH, WHEEL_RADIO_HEIGHT } from './constants'
import Text from './text'
import type { WheelPickerProps } from './types'

const WheelRadioList = ({ items, value, onChange, accessibilityLabel }: WheelPickerProps) => (
  <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel}>
    {items.map((it, i) => {
      const on = it.key === value
      return (
        <Pressable
          key={it.key}
          accessibilityRole="radio"
          accessibilityState={{ checked: on }}
          onPress={() => onChange(it.key)}
          style={[styles.radio, i < items.length - 1 && styles.radioDivided]}
        >
          <Text v="h3" weight="400" style={styles.label}>
            {it.label}
          </Text>
          {on ? (
            <Text v="h3" weight="700" color="ac" style={styles.check}>
              {CHECK_GLYPH}
            </Text>
          ) : null}
        </Pressable>
      )
    })}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  radio: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: WHEEL_RADIO_HEIGHT, borderBottomWidth: 0, borderBottomColor: theme.colors.line },
  radioDivided: { borderBottomWidth: 1 },
  label: { flex: 1, lineHeight: theme.type.b2.lineHeight },
  check: { lineHeight: theme.type.b2.lineHeight },
}))

export default WheelRadioList
