import { LegendList } from '@legendapp/list/react-native'
import { StyleSheet } from 'react-native-unistyles'
import { ADD_LABEL, EMPTY, END_REACHED_THRESHOLD, ITEM_SIZE, LOAD_ERROR, SEARCH_EMPTY_BODY } from '../constants'
import type { MaterialsBodyProps } from '../types'
import { searchEmptyTitle } from '../utils/material-view'
import MaterialsNote from './materials-note'
import MaterialsSkeleton from './materials-skeleton'

const MaterialsBody = ({ view, q, bottom, renderItem, onRetry, onAdd, onEndReached }: MaterialsBodyProps) => {
  if (view.state === 'loading') return <MaterialsSkeleton />
  if (view.state === 'error') return <MaterialsNote alert title={LOAD_ERROR.title} body={LOAD_ERROR.body} action={{ label: LOAD_ERROR.retry, onPress: onRetry }} />
  if (view.state === 'empty') {
    if (view.empty === 'search') return <MaterialsNote title={searchEmptyTitle(q)} body={SEARCH_EMPTY_BODY} />
    const empty = EMPTY[view.empty]
    return <MaterialsNote title={empty.title} body={empty.body} action={{ label: ADD_LABEL[empty.action], onPress: () => onAdd(empty.action) }} />
  }
  return (
    <LegendList
      data={view.rows}
      keyExtractor={(row) => row.key}
      renderItem={renderItem}
      getItemType={(row) => row.type}
      recycleItems
      estimatedItemSize={ITEM_SIZE}
      onEndReached={onEndReached}
      onEndReachedThreshold={END_REACHED_THRESHOLD}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.content(bottom)}
    />
  )
}

const styles = StyleSheet.create({
  content: (paddingBottom: number) => ({ paddingBottom }),
})

export default MaterialsBody
