import { TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor } from '@/theme'
import { Text } from '@/shared/components'
import { inputReset, iosLineBox } from '@/shared/components/text-field-metrics'
import { COMPOSER_COPY, COMPOSER_GEOMETRY } from '../../constants'
import { emptyFieldHeight } from '../../utils/composer-geometry'
import { composerWeight } from '../../utils/composer-weight'
import type { ComposerFieldProps } from '../../types'

const ComposerField = ({ input, inputRef, xl, fontScale, lineHeight, onHeight }: ComposerFieldProps) => (
  <View onLayout={(e) => onHeight(e.nativeEvent.layout.height)}>
    {input.value ? null : (
      <Text v="h3" weight="400" color="t4" numberOfLines={1} allowFontScaling={!xl} pointerEvents="none" style={styles.placeholder}>
        {input.placeholder}
      </Text>
    )}
    <TextInput
      ref={inputRef}
      value={input.value}
      onChangeText={input.onChangeText}
      multiline
      allowFontScaling={!xl}
      lineBreakStrategyIOS="hangul-word"
      editable={!input.disabled}
      accessibilityLabel={input.label ?? COMPOSER_COPY.message}
      maxLength={input.maxLength}
      style={styles.input(fontScale, emptyFieldHeight(input.value, lineHeight, fontScale), composerWeight(input.value))}
    />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  placeholder: { position: 'absolute', top: 0, left: 0, right: 0 },
  input: (fontScale: number, height: number | undefined, weight: ReturnType<typeof composerWeight>) => ({
    fontSize: theme.type.h3.fontSize,
    lineHeight: theme.type.h3.lineHeight,
    letterSpacing: theme.type.h3.letterSpacing,
    color: theme.colors.t1,
    maxHeight: COMPOSER_GEOMETRY.maxLines * theme.type.h3.lineHeight * fontScale,
    height,
    ...inputReset,
    ...iosLineBox(theme.type.h3.lineHeight, theme.type.h3.fontSize, fontScale),
    ...fontFor(weight),
  }),
}))

export default ComposerField
