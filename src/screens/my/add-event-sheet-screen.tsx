import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import {
  ADD_EVENT_COPY,
  atHour,
  CALENDAR_ADD,
  DATE_FIELD_HEIGHT,
  EVENT_DEFAULT_HOUR,
  EVENT_TYPES,
  fromDayParam,
  useAddCalendarEvent,
  type CalendarEventType,
} from '@/features/my'
import { Chip, DatePicker, Sheet, Text, TextField } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { firstParam, withTime } from '@/shared/utils'
import type { DayParams } from '@/shared/navigation/types'

const AddEventSheetScreen = () => {
  const dayParam = firstParam(useLocalSearchParams<DayParams>().day)
  const day = dayParam ? fromDayParam(dayParam) : null
  const [title, setTitle] = useState('')
  const [type, setType] = useState<CalendarEventType>('INTERVIEW')
  const [date, setDate] = useState<Date | null>(day)
  const [time, setTime] = useState<Date | null>(day ? atHour(day, EVENT_DEFAULT_HOUR) : null)
  const add = useAddCalendarEvent(() => router.back())

  const missing = !day
  useEffect(() => {
    if (missing) router.back()
  }, [missing])

  if (!day || !date || !time) return null

  return (
    <Sheet
      title={ADD_EVENT_COPY.title}
      gap={Platform.OS === 'ios' ? spacing[4] : undefined}
      action={{
        label: CALENDAR_ADD,
        disabled: !title.trim() || add.isPending,
        onPress: () => add.mutate({ type, title: title.trim(), startsAt: withTime(date, time).toISOString() }),
      }}
    >
      <View style={styles.dates}>
        <View style={styles.dateCell}>
          <DatePicker label={ADD_EVENT_COPY.date} mode="date" value={date} onChange={setDate} minHeight={DATE_FIELD_HEIGHT} />
        </View>
        <View style={styles.dateCell}>
          <DatePicker label={ADD_EVENT_COPY.time} mode="time" value={time} onChange={setTime} minHeight={DATE_FIELD_HEIGHT} />
        </View>
      </View>
      <TextField accessibilityLabel={ADD_EVENT_COPY.name} value={title} onChangeText={setTitle} placeholder={ADD_EVENT_COPY.name} />
      <View style={styles.types}>
        {EVENT_TYPES.map((t) => (
          <Chip key={t.key} label={t.label} on={type === t.key} onPress={() => setType(t.key)} />
        ))}
      </View>
      {add.isError ? (
        <Text v="c1" color="red">
          {ADD_EVENT_COPY.failed}
        </Text>
      ) : null}
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  dates: { flexDirection: 'row', gap: Platform.OS === 'ios' ? theme.spacing[3] : theme.spacing[2] },
  dateCell: { flex: Platform.OS === 'ios' ? undefined : 1 },
  types: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
}))

export default AddEventSheetScreen
