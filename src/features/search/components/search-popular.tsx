import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { POPULAR_TITLE, RANK_SUFFIX, SEARCH_POPULAR_LAYOUT } from '../constants'
import type { SearchPopularProps } from '../types'

const SearchPopular = ({ terms, onPick }: SearchPopularProps) => (
  <>
    {terms.length ? (
      <Text v="h3" accessibilityRole="header" style={styles.title}>
        {POPULAR_TITLE}
      </Text>
    ) : null}
    <View style={styles.grid}>
      {terms.map(({ term }, i) => (
        <Pressable key={term} accessibilityRole="button" accessibilityLabel={`${i + 1}${RANK_SUFFIX}${term}`} onPress={() => onPick(term)} style={styles.item}>
          <Text v="b1" weight="700" style={styles.rank}>
            {i + 1}
          </Text>
          <Text v="b1" numberOfLines={1} style={styles.flex}>
            {term}
          </Text>
        </Pressable>
      ))}
    </View>
  </>
)

const styles = StyleSheet.create((theme) => ({
  title: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[6], paddingBottom: theme.spacing[3] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: theme.spacing[5], columnGap: theme.spacing[3] },
  item: { width: '47%', flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[3] },
  rank: { width: SEARCH_POPULAR_LAYOUT.rankWidth, fontVariant: ['tabular-nums'] },
  flex: { flex: 1 },
}))

export default SearchPopular
