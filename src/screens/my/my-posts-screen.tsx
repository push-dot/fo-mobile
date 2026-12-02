import { router, useLocalSearchParams } from 'expo-router'
import { LegendList } from '@legendapp/list/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import type { MyPostsSort } from '@push/api-client'
import { Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import {
  asPostsView,
  countLabel,
  Empty,
  emptyCta,
  listTotal,
  ListSkeleton,
  MY_POSTS_COPY,
  MyPostRow,
  POST_ROW_ESTIMATE,
  POSTS_DEFAULT_SORT,
  postsEmptyList,
  postsMenu,
  postsTitle,
  usePostsList,
  type PostsView,
} from '@/features/my'
import { StyleSheet } from 'react-native-unistyles'
import { ACTION_ICON } from './constants'
import type { BoxParams } from '@/shared/navigation/types'

const MyPostsScreen = () => {
  const { box } = useLocalSearchParams<BoxParams>()
  const [view, setView] = useState<PostsView>(asPostsView(box))
  const [sort, setSort] = useState<MyPostsSort>(POSTS_DEFAULT_SORT)
  const query = usePostsList(view, sort)
  const posts = query.data?.data ?? []
  const list = postsEmptyList(view)
  const empty = list ? emptyCta(list) : null
  return (
    <View style={styles.screen}>
      <NativeTopBar
        title={postsTitle(view)}
        onBack={() => router.back()}
        actions={[{ icon: ACTION_ICON.more, label: MY_POSTS_COPY.more, menu: postsMenu({ view, sort }, { view: setView, sort: setSort }) }]}
      />
      {query.isLoading ? (
        <>
          <HeaderSpacer />
          <ListSkeleton />
        </>
      ) : (
        <LegendList
          recycleItems={false}
          data={posts}
          keyExtractor={(p) => p.id}
          estimatedItemSize={POST_ROW_ESTIMATE}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <Text v="c1" weight="600" color="t2" style={styles.count}>
              {countLabel(listTotal(query.data, posts.length))}
            </Text>
          }
          ListEmptyComponent={empty ? <Empty text={empty.title} action={empty.action} onAction={() => router.push(empty.href)} /> : null}
          renderItem={({ item: p }) => <MyPostRow p={p} />}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  list: { flexGrow: 1 },
  count: { paddingTop: theme.spacing[2], paddingBottom: theme.spacing[1], paddingHorizontal: theme.spacing[5] },
}))

export default MyPostsScreen
