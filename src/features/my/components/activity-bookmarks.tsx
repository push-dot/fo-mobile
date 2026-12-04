import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { careerLabel } from '@push/shared'
import { Icon, Text } from '@/shared/components'
import { hitSlopTo, useColors } from '@/theme'
import { useMyBookmarks } from '../api/hooks'
import { ACTIVITY_COPY, ACTIVITY_BOOKMARKS_LAYOUT } from '../constants'
import { bookmarkedPostingPath, emptyCta } from '../utils'
import Empty from './empty'
import ListSkeleton from './list-skeleton'
import ListTitle from './list-title'
import Logo from './logo'
import { LOCALE } from '@/shared/i18n'


const ActivityBookmarks = () => {
  const c = useColors()
  const { query, unbookmark } = useMyBookmarks()
  const { data, isLoading } = query
  if (isLoading) return <ListSkeleton />
  const list = (data?.data ?? []).filter(
    (p) => !(unbookmark.isPending && unbookmark.variables?.id === p.id),
  )
  return (
    <>
      {list.length === 0 ? (
        <Empty
          text={emptyCta('bookmarks').title}
          action={emptyCta('bookmarks').action}
          onAction={() => router.push(emptyCta('bookmarks').href)}
        />
      ) : (
        <ListTitle title={ACTIVITY_COPY.bookmarks} count={data?.page.total ?? list.length} />
      )}
      {list.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          accessibilityLabel={`${p.company} ${p.title}`}
          onPress={() => router.push(bookmarkedPostingPath(p.id))}
          style={styles.bookmark}
        >
          <Logo name={p.company} size={ACTIVITY_BOOKMARKS_LAYOUT.logoSize} />
          <View style={styles.bookmarkBody}>
            <Text v="c1" weight="600" color="t3">
              {p.company}
            </Text>
            <Text v="b1" weight="700" numberOfLines={1}>
              {p.title}
            </Text>
            <Text v="c1" color="t3">
              {p.location} · {careerLabel(p, LOCALE)}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={ACTIVITY_COPY.unbookmark}
            accessibilityState={{ selected: true }}
            onPress={() => unbookmark.mutate(p)}
            hitSlop={hitSlopTo(ACTIVITY_BOOKMARKS_LAYOUT.pressableHitSlop)}
            style={styles.unbookmark}
          >
            <Icon name="bookmark" size={ACTIVITY_BOOKMARKS_LAYOUT.bookmarkIconSize} color={c.acText} filled />
          </Pressable>
        </Pressable>
      ))}
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  bookmark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[5],
  },
  bookmarkBody: { flex: 1, minWidth: 0, gap: 1 },
  unbookmark: { width: ACTIVITY_BOOKMARKS_LAYOUT.unbookmarkWidth, height: ACTIVITY_BOOKMARKS_LAYOUT.unbookmarkHeight },
}))

export default ActivityBookmarks
