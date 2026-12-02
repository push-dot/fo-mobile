import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { RowProps } from '../types'
import { ROW_LAYOUT } from '../constants'

const Row = ({
  children,
  onPress,
  label,
  top,
}: RowProps) => (
  <Pressable
    accessibilityRole={onPress ? 'button' : undefined}
    accessibilityLabel={label}
    disabled={!onPress}
    onPress={onPress}
    style={({ pressed }) => [styles.row, top && styles.top, pressed && styles.pressed]}
  >
    {children}
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ROW_LAYOUT.rowGap,
    paddingVertical: ROW_LAYOUT.rowPaddingVertical,
    paddingHorizontal: theme.spacing[5],
    backgroundColor: 'transparent',
    borderRadius: theme.radius.xs,
  },
  top: { alignItems: 'flex-start' },
  pressed: { backgroundColor: theme.colors.fill },
}))

export default Row
