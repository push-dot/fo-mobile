import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { RECENT_CLEAR, RECENT_TITLE, REMOVE_SUFFIX, SEARCH_RECENTS_LAYOUT } from '../constants'
import type { SearchRecentsProps } from '../types'

const SearchRecents = ({ terms, onSearch, onRemove, onClear }: SearchRecentsProps) => (
  <>
    <View style={styles.header}>
      <Text v="h3" accessibilityRole="header">
        {RECENT_TITLE}
      </Text>
      <Pressable accessibilityRole="button" onPress={onClear} hitSlop={SEARCH_RECENTS_LAYOUT.pressableHitSlop}>
        <Text v="c1" weight="600" color="t3">
          {RECENT_CLEAR}
        </Text>
      </Pressable>
    </View>
    {terms.map((t) => (
      <View key={t} style={styles.row}>
        <Pressable accessibilityRole="button" onPress={() => onSearch(t)} style={styles.term}>
          <Icon name="clock" size={SEARCH_RECENTS_LAYOUT.clockIconSize} color="t3" />
          <Text v="b1" style={styles.flex} numberOfLines={1}>
            {t}
          </Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={`${t}${REMOVE_SUFFIX}`} onPress={() => onRemove(t)} style={styles.remove}>
          <Icon name="x" size={SEARCH_RECENTS_LAYOUT.xIconSize} color="t4" />
        </Pressable>
      </View>
    ))}
  </>
)

const styles = StyleSheet.create((theme) => ({
  header: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[3], paddingBottom: theme.spacing[1] },
  row: { flexDirection: 'row', alignItems: 'center' },
  term: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingLeft: theme.spacing[5], paddingVertical: theme.spacing[3] },
  flex: { flex: 1 },
  remove: { width: SEARCH_RECENTS_LAYOUT.removeWidth, height: SEARCH_RECENTS_LAYOUT.removeHeight, alignItems: 'center', justifyContent: 'center', marginRight: theme.spacing[2] },
}))

export default SearchRecents
