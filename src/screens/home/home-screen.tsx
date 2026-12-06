import { router } from 'expo-router'
import { Platform, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { HOME_SEARCH_LABEL, HOME_SECTION_KINDS, HOME_SKELETON_SECTIONS, Section, Shortcut, SHORTCUTS } from '@/features/home'
import { SECTIONS, useToggleBookmark } from '@/features/jobs'
import { NoticeBanner, notificationsBellLabel, useNoticeBanner, useUnreadCount } from '@/features/notifications'
import { FloatingHeader, NativeTopBar, Wordmark } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { ROUTES } from '@/shared/navigation/routes'
import { HOME_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const HomeScreen = () => {
  const unread = useUnreadCount()
  const banner = useNoticeBanner()
  const toggleBookmark = useToggleBookmark()
  const { scrolled, onHeight, onScroll, inset: floatingInset } = useFloatingHeader()
  const inset = Platform.OS === 'ios' ? 0 : floatingInset
  return (
    <View style={styles.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        scrollEventThrottle={HOME_SCREEN_LAYOUT.scrollViewScrollEventThrottle}
        onScroll={onScroll}
        contentContainerStyle={styles.content(inset)}
      >
        {banner.notice ? <NoticeBanner notice={banner.notice} onOpen={banner.open} onClose={banner.close} /> : null}
        <View style={styles.shortcuts}>
          {SHORTCUTS.map((s) => (
            <Shortcut key={s.label} {...s} />
          ))}
        </View>
        {HOME_SECTION_KINDS.map((kind, index) => (
          <Section key={kind} kind={kind} title={SECTIONS[kind].title} skeleton={index < HOME_SKELETON_SECTIONS} onBookmark={toggleBookmark} />
        ))}
      </ScrollView>
      <FloatingHeader scrolled={scrolled} onHeight={onHeight}>
        <NativeTopBar
          transparent
          separate
          left={<Wordmark />}
          actions={[
            { icon: ACTION_ICON.search, label: HOME_SEARCH_LABEL, onPress: () => router.push(ROUTES.search) },
            { icon: ACTION_ICON.notifications, label: notificationsBellLabel(unread), badge: unread, onPress: () => router.push(ROUTES.notifications) },
          ]}
        />
      </FloatingHeader>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: (inset: number) => ({ paddingTop: inset, paddingBottom: HOME_SCREEN_LAYOUT.contentPaddingBottom }),
  shortcuts: { flexDirection: 'row', gap: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[2] },
}))

export default HomeScreen
