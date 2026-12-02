import { Picker, Text as SwiftText } from '@expo/ui/swift-ui'
import { pickerStyle, tag } from '@expo/ui/swift-ui/modifiers'
import { StyleSheet } from 'react-native-unistyles'
import { WHEEL_HEIGHT } from './constants'
import NativeHost from './native-host'
import type { WheelPickerProps } from './types'

const WheelPicker = ({ items, value, onChange, accessibilityLabel, columns, short }: WheelPickerProps) => (
  <NativeHost style={[styles.host(columns ? WHEEL_HEIGHT.columns : short ? WHEEL_HEIGHT.short : WHEEL_HEIGHT.full), columns && styles.columns]}>
    <Picker label={accessibilityLabel} selection={value} onSelectionChange={onChange} modifiers={[pickerStyle('wheel')]}>
      {items.map((it) => (
        <SwiftText key={it.key} modifiers={[tag(it.key)]}>
          {it.label}
        </SwiftText>
      ))}
    </Picker>
  </NativeHost>
)

const styles = StyleSheet.create(() => ({
  host: (height: number) => ({ height }),
  columns: { flex: 1 },
}))

export default WheelPicker
