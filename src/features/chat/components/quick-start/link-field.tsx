import { TextInput, useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor, useColors } from '@/theme'
import { Icon } from '@/shared/components'
import { inputMetrics } from '@/shared/components/text-field-metrics'
import { QS_COPY, LINK_FIELD_LAYOUT } from '../../constants'
import type { LinkFieldProps } from '../../types'

const LinkField = ({ value, onChangeText }: LinkFieldProps) => {
  const c = useColors()
  const { fontScale } = useWindowDimensions()
  return (
    <View style={styles.linkField}>
      <Icon name="link" size={LINK_FIELD_LAYOUT.linkIconSize} color="t1" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={QS_COPY.urlPlaceholder}
        placeholderTextColor={c.t4}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        autoFocus
        accessibilityLabel={QS_COPY.linkLabel}
        style={styles.linkInput(fontScale)}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  linkField: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], minHeight: LINK_FIELD_LAYOUT.linkFieldMinHeight, paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.md, backgroundColor: theme.colors.fill },
  linkInput: (fontScale: number) => ({ flex: 1, fontSize: theme.type.b1.fontSize, letterSpacing: theme.type.b1.letterSpacing, color: theme.colors.t1, ...inputMetrics(false, fontScale), ...fontFor('400') }),
}))

export default LinkField
