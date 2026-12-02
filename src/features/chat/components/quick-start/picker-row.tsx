import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { PICKER_ROW_LAYOUT } from '../../constants'
import type { PickerRowProps } from '../../types'

const PickerRow = ({ label, value, onPress }: PickerRowProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={`${label} ${value}`} onPress={onPress} style={styles.panel}>
    <View style={styles.grow}>
      <Text v="c2" weight="600" color="t3">
        {label}
      </Text>
      <Text v="b2" weight="700" numberOfLines={1}>
        {value}
      </Text>
    </View>
    <Icon name="chev" size={PICKER_ROW_LAYOUT.chevIconSize} color="t3" />
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  panel: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[3], paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2 },
  grow: { flex: 1, minWidth: 0 },
}))

export default PickerRow
