import { NativeTabs } from 'expo-router/native-tabs'
import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useSegmentsInclude } from '@/shared/navigation'
import { tabColor, useColors, useThemeMode } from '@/theme'
import { TAB_AGENT_XCASSET, TAB_BAR_HEIGHT, TAB_DETAIL_SEGMENTS, TABS } from './constants'

const TabsScreen = () => {
  const c = useColors()
  const insets = useSafeAreaInsets()
  const mode = useThemeMode()
  const platform = Platform.OS === 'android' ? 'android' : 'ios'
  const idle = tabColor(platform, false, c)
  const selected = tabColor(platform, true, c)
  const android = platform === 'android'
  const hideBar = useSegmentsInclude(TAB_DETAIL_SEGMENTS)
  const tabs = (
    <NativeTabs
      hidden={hideBar}
      minimizeBehavior="onScrollDown"
      labelVisibilityMode="unlabeled"
      tintColor={selected}
      iconColor={{ default: idle, selected }}
      backgroundColor={android ? c.bg : undefined}
      rippleColor={c.fill}
      disableIndicator
    >
      {TABS.map((tab) => (
        <NativeTabs.Trigger key={tab.route} name={tab.route} accessibilityLabel={tab.name}>
          {'mascot' in tab ? (
            <NativeTabs.Trigger.Icon src={tab.mascot[mode]} xcasset={TAB_AGENT_XCASSET[mode]} />
          ) : (
            <NativeTabs.Trigger.Icon src={tab.icon} xcasset={{ default: `tab-${tab.asset}`, selected: `tab-${tab.asset}-on` }} />
          )}
          <NativeTabs.Trigger.Label hidden />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  )
  if (!android) return tabs
  return (
    <View style={styles.root}>
      {tabs}
      <View pointerEvents="none" style={styles.divider(insets.bottom)} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1 },
  divider: (insetBottom: number) => ({ position: 'absolute', left: 0, right: 0, bottom: TAB_BAR_HEIGHT + insetBottom, height: 1, backgroundColor: theme.colors.line }),
}))

export default TabsScreen
