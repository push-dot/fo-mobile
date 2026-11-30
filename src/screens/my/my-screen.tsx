import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { Platform, ScrollView, View } from 'react-native'
import { ActivityTab, DocsTab, MyHeader, ProfileTab, type ActivitySub } from '@/features/my'
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { FloatingHeader, SegmentedControl, useFloatingHeader } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'

type Tab = 'profile' | 'docs' | 'activity'
const TABS: { key: Tab; label: string }[] = [
  { key: 'profile', label: '프로필' },
  { key: 'docs', label: '서류' },
  { key: 'activity', label: '내 활동' },
]
const SUBS: ActivitySub[] = ['applications', 'calendar', 'bookmarks', 'follows', 'posts']
const asTab = (t?: string): Tab => (TABS.some((x) => x.key === t) ? (t as Tab) : 'profile')
const asSub = (s?: string): ActivitySub =>
  SUBS.includes(s as ActivitySub) ? (s as ActivitySub) : 'applications'

const MyScreen = () => {
  const { scrolled, onHeight, onScroll: onHeaderScroll, inset: floatingInset } = useFloatingHeader()
  const inset = Platform.OS === 'ios' ? 0 : floatingInset
  const [rowOpacity, setRowOpacity] = useState(1)
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    onHeaderScroll(e)
    setRowOpacity(Math.round(Math.max(0, 1 - e.nativeEvent.contentOffset.y / 48) * 8) / 8)
  }
  const params = useLocalSearchParams<{ tab?: string; sub?: string }>()
  const [tab, setTab] = useState<Tab>(asTab(params.tab))
  const [sub, setSub] = useState<ActivitySub>(asSub(params.sub))
  const [prevTab, setPrevTab] = useState<Tab | null>(null)

  const [seen, setSeen] = useState(params)
  if (seen.tab !== params.tab || seen.sub !== params.sub) {
    setSeen(params)
    if (params.tab) setTab(asTab(params.tab))
    if (params.sub) setSub(asSub(params.sub))
  }

  const pick = (t: Tab) => {
    setRowOpacity(1)
    setPrevTab(tab)
    setTab(t)
    router.setParams({ tab: t })
  }
  const pickSub = (s: ActivitySub) => {
    setSub(s)
    router.setParams({ sub: s })
  }

  const lead = (
    <View pointerEvents={rowOpacity < 0.25 ? 'none' : 'auto'} style={styles.lead(rowOpacity)}>
      <SegmentedControl items={TABS} value={tab} from={prevTab} onChange={pick} />
    </View>
  )

  return (
    <View style={styles.root}>
      {tab === 'profile' ? (
        <ScrollView contentInsetAdjustmentBehavior="automatic" onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={styles.content(inset)}>
          {lead}
          <ProfileTab />
        </ScrollView>
      ) : null}
      {tab === 'docs' ? <DocsTab top={inset} onScroll={onScroll} lead={lead} /> : null}
      {tab === 'activity' ? <ActivityTab sub={sub} onSub={pickSub} top={inset} onScroll={onScroll} lead={lead} /> : null}
      <FloatingHeader scrolled={scrolled} onHeight={onHeight}>
        <MyHeader />
      </FloatingHeader>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  lead: (opacity: number) => ({ paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5], opacity }),
  content: (inset: number) => ({ paddingTop: inset }),
}))

export default MyScreen
