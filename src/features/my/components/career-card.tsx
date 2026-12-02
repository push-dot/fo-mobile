import { Animated, Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { DatePicker, Icon, Switch, Text } from '@/shared/components'
import { toBoxShadow } from '@/shared/utils'
import { hitSlopTo, spacing } from '@/theme'
import { CAREER_FIELD_SURFACE, CAREER_COPY, CAREER_DRAG_SCALE, CAREER_CARD_LAYOUT } from '../constants'
import type { CareerCardProps } from '../types'
import { careerDraftHead, careerDraftPeriod, dateToYm, ymToDate } from '../utils'
import EditInput from './edit-input'

const CareerCard = ({ item: it, expanded, valid, tried, dragging, dragY, grip, onLayout, onToggle, onMove, onChange, onRemove }: CareerCardProps) => {
  const period = careerDraftPeriod(it)
  const surface = Platform.select(CAREER_FIELD_SURFACE)
  const dragStyle = { transform: [{ translateY: dragY }, { scale: CAREER_DRAG_SCALE }] }
  return (
    <Animated.View
      onLayout={(e) => onLayout(e.nativeEvent.layout.height)}
      style={[styles.card, dragging && styles.cardDragging, dragging && dragStyle]}
    >
      <View style={styles.cardHead}>
        <View
          {...grip}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={CAREER_COPY.drag}
          accessibilityActions={[
            { name: 'decrement', label: CAREER_COPY.up },
            { name: 'increment', label: CAREER_COPY.down },
          ]}
          onAccessibilityAction={(e) => onMove(e.nativeEvent.actionName === 'decrement' ? -1 : 1)}
          hitSlop={spacing[3]}
        >
          <Icon name="drag-handle" size={CAREER_CARD_LAYOUT.dragHandleIconSize} color="t3" />
        </View>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={onToggle} style={styles.cardToggle} hitSlop={hitSlopTo(CAREER_CARD_LAYOUT.pressableHitSlop)}>
          <Text v="b1" weight="700" numberOfLines={1} style={styles.flex}>
            {careerDraftHead(it)}
          </Text>
          <Icon name={expanded ? 'up' : 'down'} size={CAREER_CARD_LAYOUT.iconSize} color="t3" />
        </Pressable>
      </View>
      {period ? (
        <Text v="c1" color="t3" style={styles.period}>
          {period}
        </Text>
      ) : null}
      {expanded ? (
        <View style={styles.cardBody}>
          <EditInput label={CAREER_COPY.company} invalid={tried && !it.company.trim()} value={it.company} onChangeText={(t) => onChange({ company: t })} />
          <EditInput label={CAREER_COPY.role} invalid={tried && !it.role.trim()} value={it.role} onChangeText={(t) => onChange({ role: t })} />
          <View style={styles.dateRow}>
            <View style={styles.flex}>
              <DatePicker
                label={CAREER_COPY.start}
                mode="month"
                surface={surface}
                value={ymToDate(it.start)}
                max={new Date()}
                onChange={(d) => onChange({ start: dateToYm(d) })}
              />
            </View>
            <View style={styles.currentBox}>
              <View style={styles.currentRow}>
                <Text v="b1">{CAREER_COPY.current}</Text>
                <Switch label={CAREER_COPY.current} value={it.current} onValueChange={(v) => onChange({ current: v })} />
              </View>
            </View>
          </View>
          {!it.current ? (
            <DatePicker
              label={CAREER_COPY.end}
              mode="month"
              surface={surface}
              value={ymToDate(it.end)}
              min={ymToDate(it.start) ?? undefined}
              max={new Date()}
              onChange={(d) => onChange({ end: dateToYm(d) })}
            />
          ) : null}
          <EditInput label={CAREER_COPY.description} multiline value={it.description} onChangeText={(t) => onChange({ description: t })} />
          {!valid && tried ? (
            <Text v="c1" weight="600" color="red">
              {CAREER_COPY.missing}
            </Text>
          ) : null}
          <Pressable accessibilityRole="button" onPress={onRemove} style={styles.deleteButton}>
            <Text v="b2" weight="600" color="red">
              {CAREER_COPY.remove}
            </Text>
          </Pressable>
        </View>
      ) : null}
    </Animated.View>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  card: { padding: theme.spacing[4], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2, gap: theme.spacing[2] },
  cardDragging: {
    zIndex: 1,
    ...(Platform.OS === 'ios' ? theme.shadow.pop : { boxShadow: toBoxShadow(theme.shadow.pop) }),
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  cardToggle: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], minHeight: CAREER_CARD_LAYOUT.cardToggleMinHeight },
  period: { paddingLeft: theme.spacing[6] },
  cardBody: { gap: theme.spacing[2], paddingTop: theme.spacing[2] },
  dateRow: { flexDirection: 'row', gap: theme.spacing[2], alignItems: 'center' },
  currentBox: { flex: 1, borderRadius: theme.radius.md, backgroundColor: Platform.OS === 'ios' ? undefined : theme.colors.bg },
  currentRow: {
    minHeight: CAREER_CARD_LAYOUT.currentRowMinHeight,
    paddingLeft: theme.spacing[4],
    paddingRight: theme.spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteButton: { height: CAREER_CARD_LAYOUT.deleteButtonHeight, paddingHorizontal: theme.spacing[3], justifyContent: 'center', alignSelf: 'center' },
}))

export default CareerCard
