import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Menu, Text } from '@/shared/components'
import { CATEGORY_LABEL, CATEGORY_NONE, CATEGORY_PICK, CATEGORY_PREFIX, POST_CATEGORIES, COMPOSE_CATEGORY_FIELD_LAYOUT } from '../constants'
import { categoryLabel } from '../utils/category-label'
import type { ComposeCategoryFieldProps } from '../types'

const ComposeCategoryField = ({ category, onPick }: ComposeCategoryFieldProps) => (
  <Menu
    stretch
    accessibilityLabel={`${CATEGORY_PREFIX}${category ? categoryLabel(category) : CATEGORY_NONE}`}
    actions={POST_CATEGORIES.flatMap((x) => (x.key ? [{ key: x.key, label: x.label, selected: x.key === category, onPress: () => onPick(x.key!) }] : []))}
  >
    <View style={styles.category}>
      <Text v="b2" color="t3">
        {CATEGORY_LABEL}
      </Text>
      <View style={styles.value}>
        <Text v="b1" weight="700" color={category ? 't1' : 't4'}>
          {category ? categoryLabel(category) : CATEGORY_PICK}
        </Text>
        <Icon name="down" size={COMPOSE_CATEGORY_FIELD_LAYOUT.downIconSize} color={category ? 't1' : 't4'} />
      </View>
    </View>
  </Menu>
)

const styles = StyleSheet.create((theme) => ({
  category: {
    minHeight: COMPOSE_CATEGORY_FIELD_LAYOUT.categoryMinHeight,
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.fill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
}))

export default ComposeCategoryField
