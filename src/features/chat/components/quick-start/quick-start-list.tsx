import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { RecentList, Text } from '@/shared/components'
import ItemRow from './item-row'
import type { QuickStartListProps } from '../../types'

const QuickStartList = ({ items, empty, layout, isOn, onPress, onSeeAll }: QuickStartListProps) => (
  <View>
    {!items.length && empty ? (
      <Text v="b2" color="t3" style={styles.empty}>
        {empty}
      </Text>
    ) : null}
    <RecentList
      items={items}
      keyOf={(it) => it.id}
      moreGap={layout === 'reply' ? 0 : spacing[3]}
      onSeeAll={onSeeAll}
      renderItem={(it) => <ItemRow item={it} layout={layout} on={isOn(it.id)} onPress={() => onPress(it)} />}
    />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  empty: { paddingVertical: theme.spacing[4], textAlign: 'center' },
}))

export default QuickStartList
