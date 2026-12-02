import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { SETTINGS_ROW_HEIGHT, XL_ROW_HEIGHT, XL_ROW_LABEL, XL_ROW_VALUE, SETTINGS_ROW_ICON } from './constants'
import Icon from './icon'
import Text from './text'
import type { SettingsRowProps } from './types'

const SettingsRow = ({ label, sub, value, onPress, right, danger, chevron, mutedChevron, picker, xl }: SettingsRowProps) => {
  const labelSize = xl ? styles.labelXl : styles.label
  const valueSize = xl ? styles.valueXl : undefined
  const body = (
    <View style={[styles.row, xl && styles.rowXl]}>
      <View style={styles.labels}>
        <Text v="b1" color={danger ? 'red' : 't1'} allowFontScaling={xl ? false : undefined} style={labelSize}>
          {label}
        </Text>
        {sub ? (
          <Text v="c1" color="t3">
            {sub}
          </Text>
        ) : null}
      </View>
      {right ??
        (picker ? (
          <Icon name="updown" size={SETTINGS_ROW_ICON.picker} color="t3" />
        ) : onPress || chevron ? (
          <View style={styles.trail}>
            {value ? (
              <Text v="b2" color="t3" allowFontScaling={xl ? false : undefined} style={valueSize}>
                {value}
              </Text>
            ) : null}
            <Icon name="chev" size={SETTINGS_ROW_ICON.chevron} color={mutedChevron || value ? 't3' : 't1'} />
          </View>
        ) : value ? (
          <Text v="b2" color="t3" allowFontScaling={xl ? false : undefined} style={valueSize}>
            {value}
          </Text>
        ) : null)}
    </View>
  )
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress}>
      {body}
    </Pressable>
  ) : (
    body
  )
}

const styles = StyleSheet.create((theme) => ({
  label: { lineHeight: theme.type.b2.lineHeight },
  labelXl: XL_ROW_LABEL,
  valueXl: XL_ROW_VALUE,
  row: { minHeight: SETTINGS_ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2] },
  rowXl: { minHeight: XL_ROW_HEIGHT },
  labels: { flex: 1 },
  trail: { flexDirection: 'row', alignItems: 'center', gap: SETTINGS_ROW_ICON.trailGap },
}))

export default SettingsRow
