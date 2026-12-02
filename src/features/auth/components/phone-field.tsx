import { useState } from 'react'
import { TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, useColors } from '@/theme'
import { COUNTRY_CODE, COUNTRY_CODE_LABEL, FIELD_HEIGHT, FIELD_RADIUS, PHONE_INPUT_LABEL, PHONE_INPUT_MAX, PHONE_PLACEHOLDER, PHONE_FIELD_LAYOUT } from '../constants'
import { useSoftPad } from '../stores'
import type { PhoneFieldProps } from '../types'

const PhoneField = ({ value, onChange }: PhoneFieldProps) => {
  const c = useColors()
  const softPad = useSoftPad((state) => state.shown)
  const [focused, setFocused] = useState(false)
  return (
    <View style={styles.row}>
      <View accessible accessibilityLabel={COUNTRY_CODE_LABEL} style={styles.country}>
        <Text v="b1" weight="700">
          {COUNTRY_CODE}
        </Text>
        <Icon name="down" size={PHONE_FIELD_LAYOUT.downIconSize} color="t3" />
      </View>
      <View style={[styles.field, focused && styles.fieldFocused]}>
        <TextInput
          autoFocus
          showSoftInputOnFocus={softPad}
          accessibilityLabel={PHONE_INPUT_LABEL}
          value={value}
          onChangeText={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType="phone-pad"
          placeholder={PHONE_PLACEHOLDER}
          placeholderTextColor={c.t4}
          maxLength={PHONE_INPUT_MAX}
          selectionColor={c.ac}
          style={styles.input}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', gap: theme.spacing[2] },
  country: { height: FIELD_HEIGHT, paddingHorizontal: theme.spacing[4], borderRadius: FIELD_RADIUS, backgroundColor: theme.colors.bg2, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
  field: { flex: 1, height: FIELD_HEIGHT, paddingHorizontal: PHONE_FIELD_LAYOUT.fieldPaddingHorizontal, borderRadius: FIELD_RADIUS, backgroundColor: theme.colors.bg2, borderWidth: PHONE_FIELD_LAYOUT.fieldBorderWidth, borderColor: 'transparent', justifyContent: 'center' },
  fieldFocused: { borderColor: theme.colors.ac },
  input: { ...inputReset, fontSize: PHONE_FIELD_LAYOUT.inputFontSize, letterSpacing: PHONE_FIELD_LAYOUT.inputLetterSpacing, color: theme.colors.t1, fontVariant: ['tabular-nums'], ...fontFor('700') },
}))

export default PhoneField
