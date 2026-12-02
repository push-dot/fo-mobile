import { router, useLocalSearchParams } from 'expo-router'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import {
  Empty,
  emptyCta,
  FOLLOW_ROW_ESTIMATE,
  FollowerRow,
  followMatches,
  FOLLOWS_COPY,
  FollowSearchField,
  listTotal,
  ListSkeleton,
  peopleCount,
  PersonRow,
  useMyFollowers,
  useMyFollows,
} from '@/features/my'
import { Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import { StyleSheet } from 'react-native-unistyles'
import type { BoxParams } from '@/shared/navigation/types'

const FollowsScreen = () => {
  const { button } = useXlChrome()
  const { box } = useLocalSearchParams<BoxParams>()
  const following = box !== 'followers'
  const [q, setQ] = useState('')
  const mine = useMyFollows(following)
  const fans = useMyFollowers(!following)
  const query = following ? mine : fans
  const people = followMatches(query.data?.data ?? [], following ? q : '')
  const empty = emptyCta('follows')
  const renderItem = ({ item: p }: LegendListRenderItemProps<(typeof people)[number]>) => (following ? <PersonRow p={p} known /> : <FollowerRow p={p} />)
  return (
    <View style={styles.screen}>
      <NativeTopBar
        title={following ? FOLLOWS_COPY.following : FOLLOWS_COPY.followers}
        onBack={() => router.back()}
        right={<View style={styles.spacer(button)} />}
      />
      {query.isLoading ? (
        <>
          <HeaderSpacer />
          <ListSkeleton />
        </>
      ) : (
        <LegendList
          recycleItems={false}
          data={people}
          keyExtractor={(p) => p.userId}
          renderItem={renderItem}
          estimatedItemSize={FOLLOW_ROW_ESTIMATE}
          extraData={following}
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <>
              {following ? <FollowSearchField value={q} onChange={setQ} /> : null}
              <Text v="c1" weight="600" color="t2" style={styles.count}>
                {peopleCount(listTotal(query.data, people.length))}
              </Text>
            </>
          }
          ListEmptyComponent={
            following ? (
              <Empty text={empty.title} action={q ? undefined : empty.action} onAction={() => router.push(empty.href)} />
            ) : null
          }
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  spacer: (width: number) => ({ width }),
  list: { flexGrow: 1 },
  count: {
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[1],
    paddingHorizontal: theme.spacing[5],
  },
}))

export default FollowsScreen
