import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import type { Profile } from '@push/api-client'
import { ActivityIndicator, Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  ALL_LABEL,
  END_REACHED_THRESHOLD,
  ERROR_TOP,
  FILTER_RESET,
  FilterButton,
  HUB_CATEGORIES,
  HUB_SKELETON,
  HUB_TITLE,
  MY_PROFILE,
  NO_PROFILES,
  PROFILE_ITEM_SIZE,
  PROFILE_LOAD_FAILED,
  ProfileRow,
  SCROLL_THROTTLE,
  SEARCH_PEOPLE,
  HUB_HEADER_GAP,
  useHubFeed,
} from '@/features/hub'
import { useSessionUserId } from '@/features/auth'
import { Badge, Button, Chip, ChipRow, FloatingHeader, GlassButton, NativeTopBar, SkeletonRows, StatusNote, Text, headerActionItems, nativeBarItems, textBarItem, type GlassAction } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { spacing, useColors } from '@/theme'
import { ACTION_ICON } from './constants'

const renderItem = ({ item }: LegendListRenderItemProps<Profile>) => <ProfileRow p={item} />

const HubScreen = () => {
  const feed = useHubFeed(useSessionUserId())
  const { list } = feed
  const { scrolled, onHeight, onScroll, inset: floatingInset } = useFloatingHeader()
  const inset = Platform.OS === 'ios' ? 0 : floatingInset
  const c = useColors()
  const search: GlassAction = { icon: ACTION_ICON.search, label: SEARCH_PEOPLE, onPress: feed.openSearch }

  const header = (
    <View>
      <ChipRow paddingTop={spacing[1]}>
        <Chip label={ALL_LABEL} on={feed.category.length === 0} onPress={feed.pickAll} />
        {HUB_CATEGORIES.map((k) => (
          <Chip key={k.key} label={k.label} on={feed.category.includes(k.key)} onPress={() => feed.pick(k.key)} />
        ))}
      </ChipRow>
      <View style={[styles.toolbar, list.isEmpty && styles.toolbarEmpty]}>
        {feed.summary ? <Badge label={feed.summary} /> : null}
        <View style={styles.flex} />
        <FilterButton onPress={feed.openFilter} />
      </View>
    </View>
  )

  return (
    <View style={styles.screen}>
      <FloatingHeader scrolled={scrolled} onHeight={onHeight}>
        <NativeTopBar
          transparent
          items={nativeBarItems ? [...(feed.openMine ? [textBarItem(c, MY_PROFILE, feed.openMine, { separate: true })] : []), ...(headerActionItems([search], c, true) ?? [])] : undefined}
          left={
            <Text v="h1" accessibilityRole="header">
              {HUB_TITLE}
            </Text>
          }
          right={
            <View style={styles.right}>
              {feed.openMine ? <Button label={MY_PROFILE} variant="secondary" size="sm" glass onPress={feed.openMine} /> : null}
              <GlassButton actions={[search]} />
            </View>
          }
        />
      </FloatingHeader>
      <LegendList
        data={list.items}
        keyExtractor={(p) => p.userId}
        renderItem={renderItem}
        recycleItems
        estimatedItemSize={PROFILE_ITEM_SIZE}
        ListHeaderComponent={header}
        ListEmptyComponent={
          list.isPending ? (
            <SkeletonRows {...HUB_SKELETON} />
          ) : list.isError ? (
            <Text v="b2" color="t3" style={styles.error}>
              {PROFILE_LOAD_FAILED}
            </Text>
          ) : (
            <StatusNote lines={NO_PROFILES} action={{ label: FILTER_RESET, onPress: feed.reset }} anchored />
          )
        }
        onEndReached={list.loadMore}
        onEndReachedThreshold={END_REACHED_THRESHOLD}
        ListFooterComponent={list.isFetchingNextPage ? <ActivityIndicator style={styles.more} /> : undefined}
        contentContainerStyle={styles.content(inset)}
        contentInsetAdjustmentBehavior="automatic"
        onScroll={onScroll}
        scrollEventThrottle={SCROLL_THROTTLE}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[1],
    gap: theme.spacing[2],
  },
  toolbarEmpty: { paddingTop: theme.spacing[2] },
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  right: { flexDirection: 'row', alignItems: 'center', gap: Platform.select(HUB_HEADER_GAP) },
  error: { textAlign: 'center', marginTop: ERROR_TOP },
  more: { marginVertical: theme.spacing[4] },
  content: (paddingTop: number) => ({ flexGrow: 1, paddingTop }),
}))

export default HubScreen
