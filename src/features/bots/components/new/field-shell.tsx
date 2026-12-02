import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { sheetGlassFill } from '@/shared/hooks/use-glass-surface'
import { NEW_FIELD, NEW_FIELD_SHADOW } from '../../constants'
import type { FieldShellProps } from '../../types'

const FieldShell = ({ xl, grow, children }: FieldShellProps) => (
  <View style={[styles.field(NEW_FIELD[xl ? 'xl' : 'regular']), grow ? styles.grow : styles.inset]}>
    <View style={styles.fieldRow}>{children}</View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  field: (control: number) => ({
    height: control,
    borderRadius: control / 2,
    boxShadow: Platform.OS === 'ios' ? NEW_FIELD_SHADOW[theme.mode] : undefined,
    backgroundColor: Platform.OS === 'ios' ? (sheetGlassFill(true, theme.mode === 'dark', theme.colors) ?? undefined) : theme.colors.fill,
  }),
  fieldRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: theme.spacing[4] },
  inset: { marginHorizontal: theme.spacing[4] },
  grow: { flex: 1 },
}))

export default FieldShell
