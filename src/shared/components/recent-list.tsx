import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { recent } from '@/shared/utils'
import { SEE_ALL_LABEL, RECENT_LIST_CHEVRON } from './constants'
import Icon from './icon'
import Text from './text'
import type { RecentListProps } from './types'
import { HIT_TARGET } from '@/theme'

const RecentList = <T,>({ items, keyOf, renderItem, onSeeAll, limit, gap = 0, moreGap = 0 }: RecentListProps<T>) => {
  const shown = onSeeAll ? recent(items, limit) : items
  return (
    <View style={styles.gap(moreGap)}>
      <View style={styles.gap(gap)}>
        {shown.map((item) => (
          <View key={keyOf(item)}>{renderItem(item)}</View>
        ))}
      </View>
      {onSeeAll && items.length > shown.length ? (
        <Pressable accessibilityRole="button" onPress={onSeeAll} style={styles.more}>
          <Text v="b2" color="t3" style={styles.moreLabel}>
            {SEE_ALL_LABEL}
          </Text>
          <Icon name="chev" size={RECENT_LIST_CHEVRON} color="t3" />
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  gap: (gap: number) => ({ gap }),
  more: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1], minHeight: HIT_TARGET },
  moreLabel: { flex: 1 },
}))

export default RecentList
