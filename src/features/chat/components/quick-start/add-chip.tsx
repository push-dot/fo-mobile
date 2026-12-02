import { Platform, Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { hitSlopTo, useColors } from '@/theme'
import { Icon, Text } from '@/shared/components'
import { QS_ADD_CHIP_HIT, QS_COPY, ADD_CHIP_LAYOUT } from '../../constants'
import type { AddChipProps } from '../../types'

const AddChip = ({ onPress }: AddChipProps) => {
  const c = useColors()
  const fg = Platform.OS === 'ios' ? c.t1 : c.t2
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={hitSlopTo(QS_ADD_CHIP_HIT)} style={styles.addChip}>
      <Icon name="plus" size={ADD_CHIP_LAYOUT.plusIconSize} color={fg} />
      <Text v="c1" weight="600" style={styles.addLabel}>
        {QS_COPY.addChip}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  addChip: { minHeight: ADD_CHIP_LAYOUT.addChipMinHeight, borderRadius: theme.radius.chip, flexDirection: 'row', alignItems: 'center', paddingHorizontal: ADD_CHIP_LAYOUT.addChipPaddingHorizontal, gap: theme.spacing[1], backgroundColor: theme.colors.fill },
  addLabel: { fontSize: ADD_CHIP_LAYOUT.addLabelFontSize, color: Platform.OS === 'ios' ? theme.colors.t1 : theme.colors.t2 },
}))

export default AddChip
