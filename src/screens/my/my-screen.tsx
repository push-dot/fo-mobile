import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { Platform, ScrollView, View } from 'react-native'
import {
  ActivityTab,
  asActivitySub,
  asMyTab,
  DocsTab,
  LEAD_HIDDEN_BELOW,
  leadOpacity,
  MY_TABS,
  MyHeader,
  ProfileTab,
  SCROLL_THROTTLE,
  type ActivitySub,
  type MyTab,
} from '@/features/my'
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { FloatingHeader, SegmentedControl } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { StyleSheet } from 'react-native-unistyles'
import type { MyTabParams } from '@/shared/navigation/types'

const MyScreen = () => {
  const { scrolled, onHeight, onScroll: onHeaderScroll, inset: floatingInset } = useFloatingHeader()
  const inset = Platform.OS === 'ios' ? 0 : floatingInset
  const [rowOpacity, setRowOpacity] = useState(1)
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    onHeaderScroll(e)
    setRowOpacity(leadOpacity(e.nativeEvent.contentOffset.y))
  }
  const params = useLocalSearchParams<MyTabParams>()
  const [tab, setTab] = useState<MyTab>(asMyTab(params.tab))
  const [sub, setSub] = useState<ActivitySub>(asActivitySub(params.sub))
  const [prevTab, setPrevTab] = useState<MyTab | null>(null)

  const [seen, setSeen] = useState(params)
  if (seen.tab !== params.tab || seen.sub !== params.sub) {
    setSeen(params)
    if (params.tab) setTab(asMyTab(params.tab))
    if (params.sub) setSub(asActivitySub(params.sub))
  }

  const pick = (t: MyTab) => {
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
    <View pointerEvents={rowOpacity < LEAD_HIDDEN_BELOW ? 'none' : 'auto'} style={styles.lead(rowOpacity)}>
      <SegmentedControl items={MY_TABS} value={tab} from={prevTab} onChange={pick} />
    </View>
  )

  return (
    <View style={styles.root}>
      {tab === 'profile' ? (
        <ScrollView contentInsetAdjustmentBehavior="automatic" onScroll={onScroll} scrollEventThrottle={SCROLL_THROTTLE} contentContainerStyle={styles.content(inset)}>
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
