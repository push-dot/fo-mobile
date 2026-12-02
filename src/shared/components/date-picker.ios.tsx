import { DatePicker as SwiftDatePicker } from '@expo/ui/swift-ui'
import { accessibilityLabel as a11yLabel, datePickerStyle, labelsHidden } from '@expo/ui/swift-ui/modifiers'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { clampMonth, yearsBetween } from '@/shared/utils'
import { DATE_FIELD_HEIGHT, MONTH_SUFFIX, MONTHS, PICKER_LABEL, YEAR_SUFFIX } from './constants'
import Menu from './menu'
import NativeHost from './native-host'
import Text from './text'
import type { DatePickerProps, DateSurface } from './types'

const DatePicker = ({ value, onChange, label, mode = 'date', min, max, surface = 'fill', minHeight = DATE_FIELD_HEIGHT }: DatePickerProps) => {
  if (mode !== 'month')
    return (
      <NativeHost matchContents>
        <SwiftDatePicker
          selection={value ?? undefined}
          displayedComponents={[mode === 'time' ? 'hourAndMinute' : 'date']}
          range={{ start: min, end: max }}
          onDateChange={onChange}
          modifiers={[datePickerStyle('compact'), labelsHidden(), a11yLabel(label)]}
        />
      </NativeHost>
    )
  const pick = (year: number, month: number) => onChange(clampMonth(new Date(year, month - 1, 1), min, max))
  const year = value?.getFullYear()
  const month = value ? value.getMonth() + 1 : new Date().getMonth() + 1
  return (
    <View style={styles.field(minHeight, surface)}>
      <Menu
        accessibilityLabel={`${label} ${PICKER_LABEL.year}`}
        actions={yearsBetween(new Date(), min, max).map((y) => ({ key: String(y), label: `${y}${YEAR_SUFFIX}`, selected: y === year, onPress: () => pick(y, month) }))}
      >
        <Text v="b1" color={value ? 't1' : 't3'}>
          {value ? `${year}${YEAR_SUFFIX}` : label}
        </Text>
      </Menu>
      {value ? (
        <Menu
          accessibilityLabel={`${label} ${PICKER_LABEL.month}`}
          actions={MONTHS.map((m) => ({ key: String(m), label: `${m}${MONTH_SUFFIX}`, selected: m === month, onPress: () => pick(value.getFullYear(), m) }))}
        >
          <Text v="b1">{`${month}${MONTH_SUFFIX}`}</Text>
        </Menu>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  field: (minHeight: number, surface: DateSurface) => ({
    minHeight,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors[surface],
    paddingHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[1],
  }),
}))

export default DatePicker
