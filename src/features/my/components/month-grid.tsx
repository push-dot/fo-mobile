import { useState } from 'react'
import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GlassButton, Text } from '@/shared/components'
import { DAY } from '@/shared/utils'
import { useCalendarEvents } from '../api/hooks'
import { MONTH_COPY, MONTH_DAY_SIZE, MONTH_HEAD_PAD_RIGHT, MONTH_ROW_PAD, MONTH_SHEET_INSET, WEEKDAYS, MONTH_GRID_LAYOUT, ACTION_ICON } from '../constants'
import { dayCellLabel, dayTitle, monthGrid, monthTitle, sameDay } from '../utils'
import type { MonthGridProps } from '../types'

const MonthGrid = ({ selected, onSelect }: MonthGridProps) => {
  const today = new Date()
  const [month, setMonth] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1))
  const cells = monthGrid(month.getFullYear(), month.getMonth())
  const to = new Date(cells[cells.length - 1]!.getTime() + DAY)
  const { data } = useCalendarEvents(cells[0]!.toISOString(), to.toISOString())
  const events = data?.data ?? []
  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1))
  return (
    <View style={styles.grid}>
      <View style={styles.head}>
        <Text v="h2" accessibilityRole="header" style={styles.month}>
          {monthTitle(month)}
        </Text>
        <View style={styles.nav}>
          <GlassButton filled actions={[{ icon: ACTION_ICON.back, label: MONTH_COPY.prev, onPress: () => shift(-1) }]} />
        </View>
        <View style={styles.nav}>
          <GlassButton filled actions={[{ icon: ACTION_ICON.next, label: MONTH_COPY.next, onPress: () => shift(1) }]} />
        </View>
      </View>
      <View style={styles.week}>
        {WEEKDAYS.map((w) => (
          <Text key={w} v="c2" weight="700" color="t3" style={styles.weekday}>
            {w}
          </Text>
        ))}
      </View>
      <View style={styles.cells}>
        {cells.map((d) => {
          const inMonth = d.getMonth() === month.getMonth()
          const isSel = sameDay(d, selected)
          const isToday = sameDay(d, today)
          const count = events.filter((e) => sameDay(new Date(e.startsAt), d)).length
          return (
            <Pressable
              key={d.toISOString()}
              accessibilityRole="button"
              accessibilityLabel={dayCellLabel(dayTitle(d, today), count)}
              accessibilityState={{ selected: isSel }}
              onPress={() => onSelect(d)}
              style={styles.cell}
            >
              <View style={styles.day}>
                {isSel ? <View style={styles.selected} /> : null}
                <Text v="b2" weight={isSel || isToday ? '800' : '600'} style={[styles.date, !inMonth && styles.dateOut, isSel && styles.dateSelected]}>
                  {d.getDate()}
                </Text>
              </View>
              <View style={styles.dots}>
                {Array.from({ length: Math.min(count, MONTH_GRID_LAYOUT.maxDots) }, (_, i) => (
                  <View key={i} style={styles.dot} />
                ))}
              </View>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  grid: { marginHorizontal: -Platform.select(MONTH_SHEET_INSET), gap: theme.spacing[2] },
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1], paddingLeft: Platform.select(MONTH_ROW_PAD), paddingRight: Platform.select(MONTH_HEAD_PAD_RIGHT) },
  month: { flex: 1 },
  nav: { marginVertical: -theme.spacing[1] },
  week: { flexDirection: 'row', paddingHorizontal: Platform.select(MONTH_ROW_PAD) },
  weekday: { flex: 1, textAlign: 'center' },
  cells: { flexDirection: 'row', flexWrap: 'wrap', paddingTop: theme.spacing[1], paddingBottom: Platform.select(MONTH_SHEET_INSET), paddingHorizontal: Platform.select(MONTH_ROW_PAD) },
  cell: { width: `${MONTH_GRID_LAYOUT.cellWidth / MONTH_GRID_LAYOUT.cellWidth2}%`, height: MONTH_GRID_LAYOUT.cellHeight, alignItems: 'center', gap: theme.spacing[1] },
  day: { width: MONTH_DAY_SIZE, height: MONTH_DAY_SIZE, alignItems: 'center', justifyContent: 'center' },
  selected: { position: 'absolute', inset: 0, borderRadius: MONTH_DAY_SIZE / 2, backgroundColor: theme.colors.t1 },
  date: { fontSize: MONTH_GRID_LAYOUT.dateFontSize, color: theme.colors.t1 },
  dateOut: { color: theme.colors.t4 },
  dateSelected: { color: theme.colors.bg },
  dots: { flexDirection: 'row', gap: theme.spacing[1], height: MONTH_GRID_LAYOUT.dotsHeight },
  dot: { width: MONTH_GRID_LAYOUT.dotWidth, height: MONTH_GRID_LAYOUT.dotHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.t2 },
}))

export default MonthGrid
