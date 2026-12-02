import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { RADIO_SIZE, RADIO_ROW_LAYOUT } from '../constants'
import type { RadioRowProps } from '../types'

const RadioRow = ({ label, on, onPress }: RadioRowProps) => (
  <Pressable accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={onPress} style={styles.row}>
    <Text v="b1" weight={on ? '700' : '600'} style={styles.label}>
      {label}
    </Text>
    <View style={[styles.radio, on && styles.radioOn]} />
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4], paddingVertical: theme.spacing[4], paddingHorizontal: theme.spacing[1] },
  label: { flex: 1 },
  radio: { width: RADIO_SIZE, height: RADIO_SIZE, borderRadius: RADIO_SIZE / 2, borderWidth: RADIO_ROW_LAYOUT.radioBorderWidth, borderColor: theme.colors.t4 },
  radioOn: { borderWidth: RADIO_ROW_LAYOUT.radioOnBorderWidth, borderColor: theme.colors.ac },
}))

export default RadioRow
