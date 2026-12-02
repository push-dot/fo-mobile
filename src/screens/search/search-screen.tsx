import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { LIST_BOTTOM, SEARCH_ITEM_SIZE, SearchBar, SearchPopular, SearchRecents, SearchResultRow, SearchResultsEmpty, SearchResultsHeader, searchItemKey, searchItemType, useSearchPage, type SearchItem } from '@/features/search'
import type { SearchScreenProps } from './types'

const SearchScreen = ({ initialTab = 'postings' }: SearchScreenProps) => {
  const page = useSearchPage(initialTab)
  const { results, recent } = page
  const renderItem = ({ item }: LegendListRenderItemProps<SearchItem>) => <SearchResultRow item={item} q={page.q} onOpen={page.remember} />

  return (
    <View style={styles.root}>
      <SearchBar value={page.text} onChange={page.setText} onSubmit={page.submit} />
      {!page.q ? (
        <ScrollView contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollContent}>
          {recent.terms.length ? <SearchRecents terms={recent.terms} onSearch={page.search} onRemove={recent.remove} onClear={recent.clear} /> : null}
          <SearchPopular terms={page.popular} onPick={page.pick} />
        </ScrollView>
      ) : (
        <LegendList<SearchItem>
          data={results.items}
          keyExtractor={searchItemKey}
          getItemType={searchItemType}
          recycleItems
          estimatedItemSize={SEARCH_ITEM_SIZE}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.listContent}
          onEndReached={results.loadMore}
          ListHeaderComponent={
            <SearchResultsHeader
              q={page.q}
              chips={results.chips}
              tab={page.tab}
              onTab={page.setTab}
              loading={results.loading}
              shown={results.items.length > 0}
              total={results.total}
              more={results.more}
              sort={page.sort}
              onSort={page.setSort}
            />
          }
          renderItem={renderItem}
          ListEmptyComponent={<SearchResultsEmpty loading={results.loading} failed={results.isError} done={results.isSuccess} onRetry={results.refetch} />}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  scrollContent: { paddingBottom: LIST_BOTTOM },
  listContent: { flexGrow: 1, paddingBottom: LIST_BOTTOM },
}))

export default SearchScreen
