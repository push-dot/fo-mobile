import { DatePickerDialog, TimePickerDialog } from '@expo/ui/jetpack-compose'
import { useState } from 'react'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { formatDay, formatMonth, formatTime, fromPickerUtc, startOfMonth, toPickerUtc, withTime } from '@/shared/utils'
import { useColors } from '@/theme'
import { DATE_FIELD_HEIGHT, DATE_PICKER_ICON } from './constants'
import Icon from './icon'
import NativeHost from './native-host'
import Text from './text'
import type { DatePickerProps, DateSurface } from './types'

const FORMAT = { date: formatDay, time: formatTime, month: formatMonth }

const DatePicker = ({ value, onChange, label, mode = 'date', min, max, surface = 'fill', minHeight = DATE_FIELD_HEIGHT }: DatePickerProps) => {
  const c = useColors()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => setOpen(true)}
        style={styles.field(minHeight, surface)}
      >
        <Text v="b1" color={value ? 't1' : 't4'} style={styles.value}>
          {value ? FORMAT[mode](value) : label}
        </Text>
        {mode === 'month' ? null : <Icon name={mode === 'time' ? 'clock' : 'calendar'} size={DATE_PICKER_ICON} color="t3" />}
      </Pressable>
      {open ? (
        <NativeHost matchContents>
          {mode === 'time' ? (
            <TimePickerDialog
              initialDate={value?.toISOString()}
              is24Hour={false}
              color={c.ac}
              onDateSelected={(d) => (close(), onChange(withTime(value ?? d, d)))}
              onDismissRequest={close}
            />
          ) : (
            <DatePickerDialog
              initialDate={value ? toPickerUtc(value) : null}
              selectableDates={{ start: min, end: max }}
              color={c.ac}
              onDateSelected={(d) => {
                close()
                const day = fromPickerUtc(d)
                onChange(mode === 'month' ? startOfMonth(day) : day)
              }}
              onDismissRequest={close}
            />
          )}
        </NativeHost>
      ) : null}
    </>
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
    gap: theme.spacing[2],
  }),
  value: { flex: 1 },
}))

export default DatePicker
