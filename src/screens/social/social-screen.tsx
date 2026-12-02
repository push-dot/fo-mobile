import type { Post } from '@push/api-client'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { ActivityIndicator, Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  FeedSeparator,
  END_REACHED_THRESHOLD,
  FEED_EMPTY,
  FEED_FAILED,
  FEED_ITEM_SIZE,
  POST_CATEGORIES,
  PostCard,
  PostListSkeleton,
  RETRY_LABEL,
  SCROLL_THROTTLE,
  SEARCH_LABEL,
  SOCIAL_TITLE,
  WRITE_LABEL,
  useSocialFeed,
} from '@/features/social'
import { Chip, ChipRow, FloatingHeader, GlassButton, NativeTopBar, StatusNote, Text, type GlassAction } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { spacing } from '@/theme'
import { ACTION_ICON } from './constants'

const renderItem = ({ item }: LegendListRenderItemProps<Post>) => <PostCard post={item} />

const SocialScreen = () => {
  const social = useSocialFeed()
  const { feed } = social
  const { scrolled, onHeight, onScroll, inset: floatingInset } = useFloatingHeader()
  const inset = Platform.OS === 'ios' ? 0 : floatingInset
  const search: GlassAction = { icon: ACTION_ICON.search, label: SEARCH_LABEL, onPress: social.openSearch }
  const write: GlassAction = { icon: ACTION_ICON.add, label: WRITE_LABEL, onPress: social.openCompose }

  return (
    <View style={styles.screen}>
      <FloatingHeader scrolled={scrolled} onHeight={onHeight}>
        <NativeTopBar
          transparent
          separate
          actions={[search, write]}
          left={
            <Text v="h1" accessibilityRole="header">
              {SOCIAL_TITLE}
            </Text>
          }
          right={
            <>
              <GlassButton actions={[search]} />
              <GlassButton actions={[write]} />
            </>
          }
        />
      </FloatingHeader>
      <LegendList
        data={feed.posts}
        keyExtractor={(p) => p.id}
        renderItem={renderItem}
        recycleItems
        estimatedItemSize={FEED_ITEM_SIZE}
        ItemSeparatorComponent={FeedSeparator}
        contentInsetAdjustmentBehavior="automatic"
        onEndReached={feed.loadMore}
        onEndReachedThreshold={END_REACHED_THRESHOLD}
        refreshing={social.refreshing}
        onRefresh={social.refresh}
        contentContainerStyle={styles.list(inset)}
        onScroll={onScroll}
        scrollEventThrottle={SCROLL_THROTTLE}
        showsVerticalScrollIndicator={feed.posts.length > 0}
        ListHeaderComponent={
          <View style={styles.chips}>
            <ChipRow paddingTop={spacing[2]} paddingBottom={spacing[1]}>
              {POST_CATEGORIES.map((cat) => (
                <Chip key={cat.label} label={cat.label} on={cat.key === social.category} onPress={() => social.setCategory(cat.key)} />
              ))}
            </ChipRow>
          </View>
        }
        ListEmptyComponent={
          feed.isPending ? (
            <PostListSkeleton />
          ) : (
            <StatusNote
              lines={[feed.isError ? FEED_FAILED : FEED_EMPTY]}
              action={feed.isError ? { label: RETRY_LABEL, onPress: () => void feed.refetch() } : { label: WRITE_LABEL, onPress: social.openCompose }}
              anchored
            />
          )
        }
        ListFooterComponent={feed.isFetchingNextPage ? <ActivityIndicator style={styles.footer} /> : undefined}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  list: (inset: number) => ({ flexGrow: 1, paddingTop: inset }),
  chips: { marginBottom: theme.spacing[1] },
  footer: { padding: theme.spacing[5] },
}))

export default SocialScreen
