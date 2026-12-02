import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { ActivityIndicator, useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { Posting } from '@push/api-client'
import { usePostingList, useToggleBookmark } from '../api/hooks'
import { END_REACHED_THRESHOLD, GRID, SCROLL_THROTTLE, POSTING_GRID_LAYOUT } from '../constants'
import { gridFillWidth, gridItemSize } from '../utils/grid'
import GridCard from './grid-card'
import GridGap from './grid-gap'
import PostingGridEmpty from './posting-grid-empty'
import type { PostingGridProps } from '../types'

const PostingGrid = ({ filters, header, onReset, topInset = 0, onScroll }: PostingGridProps) => {
  const { width } = useWindowDimensions()
  const cardWidth = gridFillWidth(width)
  const list = usePostingList(filters)
  const toggleBookmark = useToggleBookmark()
  const renderItem = ({ item, index }: LegendListRenderItemProps<Posting>) => (
    <View style={styles.cell(index % POSTING_GRID_LAYOUT.columns === 1)}>
      <GridCard posting={item} width={cardWidth} onBookmark={toggleBookmark} />
    </View>
  )
  return (
    <LegendList
      data={list.items}
      keyExtractor={(p) => p.id}
      numColumns={POSTING_GRID_LAYOUT.columns}
      recycleItems
      estimatedItemSize={gridItemSize(cardWidth)}
      contentInsetAdjustmentBehavior="never"
      ListHeaderComponent={header}
      ListHeaderComponentStyle={styles.bleed}
      contentContainerStyle={styles.content(topInset)}
      onScroll={onScroll}
      scrollEventThrottle={SCROLL_THROTTLE}
      ItemSeparatorComponent={GridGap}
      renderItem={renderItem}
      onEndReached={list.loadMore}
      onEndReachedThreshold={END_REACHED_THRESHOLD}
      ListEmptyComponent={<PostingGridEmpty pending={list.isPending} failed={list.isError} cardWidth={cardWidth} onReset={onReset} />}
      ListFooterComponent={list.isFetchingNextPage ? <ActivityIndicator style={styles.more} /> : undefined}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  bleed: { marginHorizontal: -theme.spacing[5] },
  cell: (right: boolean) => ({ alignItems: right ? 'flex-end' : 'flex-start' }),
  content: (topInset: number) => ({ flexGrow: 1, paddingTop: topInset, paddingBottom: GRID.bottom, paddingHorizontal: theme.spacing[5] }),
  more: { marginTop: theme.spacing[2] },
}))

export default PostingGrid
