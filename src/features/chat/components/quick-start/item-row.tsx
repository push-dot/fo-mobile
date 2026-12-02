import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Text } from '@/shared/components'
import { itemMarkSize, itemRowA11y, itemRowHeight, itemRowParts } from '../../utils/quick-start-form'
import Mark from '../mark'
import Pick from '../pick'
import type { ItemRowProps } from '../../types'

const ItemRow = ({ item, layout, on, onPress }: ItemRowProps) => {
  const parts = itemRowParts(layout)
  const content = (
    <View style={[styles.itemRow(itemRowHeight(layout, !!item.logo)), !!item.body && styles.itemRowBody]}>
      {parts.leadPick ? <Pick on={on} square /> : null}
      {item.logo ? <Mark text={item.logo.text} color={item.logo.color} size={itemMarkSize(layout)} /> : null}
      {item.avatar ? <Mark text={item.avatar.text} color={item.avatar.color} round /> : null}
      <View style={[styles.grow, !!item.body && styles.itemTextBody]}>
        {item.over ? (
          <Text v="c1" weight="600" color="t3">
            {item.over}
          </Text>
        ) : null}
        <View style={styles.titleRow}>
          <Text v="b1" weight="700" numberOfLines={1} style={styles.shrink}>
            {item.title}
          </Text>
          {parts.inlineBadge && item.badge ? <Badge {...item.badge} /> : null}
          {parts.meta && item.meta ? (
            <Text v="c2" color="t3" style={styles.meta}>
              {item.meta}
            </Text>
          ) : null}
        </View>
        {item.sub ? (
          <Text v={parts.logoSub && item.logo ? 'c2' : 'c1'} color="t3" numberOfLines={1}>
            {item.sub}
          </Text>
        ) : null}
        {item.body ? (
          <Text v="b2" color="t2" numberOfLines={1}>
            {item.body}
          </Text>
        ) : null}
      </View>
      {parts.trailBadge && item.badge ? <Badge {...item.badge} /> : null}
      {parts.trailPick ? <Pick on={on} /> : null}
    </View>
  )
  if (!onPress) return content
  const a11y = itemRowA11y(layout, on)
  return (
    <Pressable accessibilityRole={a11y.role} accessibilityState={a11y.state} onPress={onPress}>
      {content}
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  itemRow: (minHeight: number) => ({ flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight, paddingVertical: 0 }),
  itemRowBody: { alignItems: 'flex-start', paddingVertical: theme.spacing[3] },
  itemTextBody: { gap: theme.spacing[1] },
  grow: { flex: 1, minWidth: 0 },
  shrink: { flexShrink: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  meta: { marginLeft: 'auto' },
}))

export default ItemRow
