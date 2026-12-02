import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import ChoiceRow from './choice-row'
import { CHEVRON, LIST_GAP } from './constants'
import type { ChoiceItemsProps } from './types'

const ChoiceItems = ({ items, run }: ChoiceItemsProps) => (
  <View style={styles.list}>
    {items.map((item, i) => (
      <ChoiceRow key={item.label} last={i === items.length - 1} accessibilityRole="button" accessibilityLabel={item.label} onPress={() => run(item.onPress)}>
        <View style={styles.flex}>
          <Text v="h3" weight="400" color={item.destructive ? 'red' : 't1'}>
            {item.label}
          </Text>
          {item.sub ? (
            <Text v="c1" color="t3">
              {item.sub}
            </Text>
          ) : null}
        </View>
        {item.chevron ? (
          <Text v="b2" color="t3">
            {CHEVRON}
          </Text>
        ) : null}
      </ChoiceRow>
    ))}
  </View>
)

const styles = StyleSheet.create(() => ({
  list: { gap: LIST_GAP },
  flex: { flex: 1 },
}))

export default ChoiceItems
