import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Menu, Text } from '@/shared/components'
import FieldLabel from './field-label'
import type { SelectFieldProps } from '../types'
import { SELECT_FIELD_LAYOUT } from '../constants'

const SelectField = ({ label, value, actions }: SelectFieldProps) => (
  <View style={styles.selectField}>
    <FieldLabel>{label}</FieldLabel>
    <Menu actions={actions} accessibilityLabel={`${label} ${value}`} stretch>
      <View style={styles.selectBox}>
        <Text v="b1">{value}</Text>
        <Icon name="down" size={SELECT_FIELD_LAYOUT.downIconSize} color="t1" />
      </View>
    </Menu>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  selectField: { flex: 1, gap: theme.spacing[2] },
  selectBox: {
    minHeight: SELECT_FIELD_LAYOUT.selectBoxMinHeight,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.fill,
    paddingHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
}))

export default SelectField
