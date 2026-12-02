import { View } from 'react-native'
import { Icon } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { onAccent } from '@/theme'
import { TERM_CHECK, TERM_CHECKBOX_LAYOUT } from '../constants'
import type { TermCheckboxProps } from '../types'

const TermCheckbox = ({ checked, size }: TermCheckboxProps) => (
  <View style={[styles.box(size), checked ? styles.boxChecked : styles.boxEmpty]}>
    {checked ? <Icon name="check" size={TERM_CHECK.icon} color={onAccent} /> : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  box: (size: number) => ({ width: size, height: size, borderRadius: TERM_CHECK.radius, borderColor: theme.colors.t3, alignItems: 'center', justifyContent: 'center' }),
  boxChecked: { borderWidth: 0, backgroundColor: theme.colors.ac },
  boxEmpty: { borderWidth: TERM_CHECKBOX_LAYOUT.boxEmptyBorderWidth, backgroundColor: 'transparent' },
}))

export default TermCheckbox
