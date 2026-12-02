import { Platform, TextInput } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, useColors } from '@/theme'
import type { EditInputProps } from '../types'
import { EDIT_INPUT_LAYOUT } from '../constants'

const EditInput = ({ value, onChangeText, label, placeholder, multiline, keyboardType, invalid }: EditInputProps) => {
  const c = useColors()
  return (
    <TextInput
      accessibilityLabel={label}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder ?? label}
      placeholderTextColor={c.t4}
      multiline={multiline}
      keyboardType={keyboardType}
      style={styles.input(!!multiline, !!invalid)}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  input: (multiline: boolean, invalid: boolean) => ({
    ...inputReset,
    minHeight: multiline ? EDIT_INPUT_LAYOUT.inputMinHeightMultiline : EDIT_INPUT_LAYOUT.inputMinHeight,
    borderRadius: theme.radius.md,
    backgroundColor: Platform.OS === 'ios' ? undefined : theme.colors.bg,
    ...(invalid && Platform.OS !== 'ios' ? { borderWidth: EDIT_INPUT_LAYOUT.inputBorderWidthInvalid, borderColor: theme.colors.red } : null),
    paddingHorizontal: theme.spacing[4],
    paddingTop: multiline ? theme.spacing[3] : 0,
    fontSize: (multiline ? theme.type.b2 : theme.type.b1).fontSize,
    lineHeight: (multiline ? theme.type.b2 : theme.type.b1).lineHeight,
    letterSpacing: (multiline ? theme.type.b2 : theme.type.b1).letterSpacing,
    color: theme.colors.t1,
    textAlignVertical: multiline ? 'top' : 'center',
    ...fontFor('400'),
  }),
}))

export default EditInput
