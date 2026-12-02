import { Platform, TextInput, useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor, iosSystemFill, type, useColors } from '@/theme'
import { TEXT_FIELD_HEIGHT, TEXT_FIELD_ICON } from './constants'
import GlassField from './glass-field'
import Icon from './icon'
import { inputMetrics, iosLineBox } from './text-field-metrics'
import Text from './text'
import type { TextFieldProps } from './types'

const TextField = ({ icon, label, max, multiline, value, style, variant = 'field', compact, slim, trailing, minHeight, ...rest }: TextFieldProps) => {
  const c = useColors()
  const { fontScale } = useWindowDimensions()
  const search = variant === 'search'
  const glass = Platform.OS === 'ios' && (search || icon === 'search')
  const Surface = glass ? GlassField : View
  return (
    <Surface
      style={styles.surface(search || !!slim, !!slim, glass, !!(multiline || label), minHeight ?? (slim ? TEXT_FIELD_HEIGHT.slim : search || compact ? TEXT_FIELD_HEIGHT.compact : TEXT_FIELD_HEIGHT.regular))}
    >
      {label ? (
        <Text v="c1" weight="700" color="t3">
          {label}
        </Text>
      ) : null}
      <View style={[styles.row, multiline && styles.rowTop]}>
        {(search ? 'search' : icon) ? <Icon name={search ? 'search' : icon!} size={slim ? TEXT_FIELD_ICON.slim : search ? TEXT_FIELD_ICON.search : TEXT_FIELD_ICON.regular} color={search || slim ? 't3' : 't1'} /> : null}
        <TextInput
          value={value}
          multiline={multiline}
          lineBreakStrategyIOS="hangul-word"
          maxLength={max}
          placeholderTextColor={c.t4}
          accessibilityLabel={label}
          style={[styles.input(!!slim, !!multiline, fontScale), multiline && styles.lineBox(StyleSheet.flatten(style)?.lineHeight ?? type.b1.lineHeight, fontScale), style]}
          {...rest}
        />
        {trailing}
      </View>
      {max && multiline ? (
        <Text v="c2" color="t3" style={styles.counter}>
          {(value ?? '').length} / {max}
        </Text>
      ) : null}
    </Surface>
  )
}

const styles = StyleSheet.create((theme) => ({
  surface: (pill: boolean, slim: boolean, glass: boolean, padded: boolean, minHeight: number) => ({
    borderRadius: pill ? theme.radius.pill : theme.radius.md,
    backgroundColor: glass ? undefined : slim ? iosSystemFill[theme.mode] : theme.colors.fill,
    paddingHorizontal: slim ? theme.spacing[3] : theme.spacing[4],
    paddingVertical: padded ? theme.spacing[4] : 0,
    minHeight,
    justifyContent: 'center',
    gap: theme.spacing[2],
  }),
  input: (slim: boolean, multiline: boolean, fontScale: number) => ({
    flex: 1,
    fontSize: slim ? type.h3.fontSize : type.b1.fontSize,
    letterSpacing: slim ? type.b1.letterSpacing * (type.h3.fontSize / type.b1.fontSize) : type.b1.letterSpacing,
    color: theme.colors.t1,
    ...inputMetrics(multiline, fontScale),
    textAlignVertical: multiline ? 'top' : 'center',
    ...fontFor('400'),
  }),
  lineBox: (lineHeight: number, fontScale: number) => iosLineBox(lineHeight, type.b1.fontSize, fontScale) ?? {},
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  rowTop: { alignItems: 'flex-start' },
  counter: { alignSelf: 'flex-end' },
}))

export default TextField
