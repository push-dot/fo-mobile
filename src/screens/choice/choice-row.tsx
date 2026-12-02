import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { iosSeparator } from '@/theme'
import { pm8Row } from './choice-sheet-layout'
import type { ChoiceRowProps } from './types'

const ChoiceRow = ({ last, mark = false, children, onPress, ...rest }: ChoiceRowProps) =>
  onPress ? (
    <Pressable onPress={onPress} {...rest} style={styles.row(last, mark)}>
      {children}
    </Pressable>
  ) : (
    <View style={styles.row(last, mark)}>{children}</View>
  )

const styles = StyleSheet.create((theme) => ({
  row: (last: boolean, mark: boolean) => ({
    ...pm8Row(mark),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[1],
    borderBottomWidth: last ? 0 : 1,
    borderBottomColor: Platform.OS === 'ios' ? iosSeparator[theme.mode] : theme.colors.line,
  }),
}))

export default ChoiceRow
