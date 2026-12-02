import { platform, radius } from '@push/design-system'
import { ANDROID_TAB_BAR_HEIGHT } from './constants'
import type { TabPlatform } from './types'

export const platformTokens = (os: TabPlatform) => ({
  ...platform[os],
  tabBarHeight: os === 'ios' ? platform.ios.tabBarHeight : ANDROID_TAB_BAR_HEIGHT + platform.android.safeBottom,
  buttonRadius: os === 'ios' ? radius.buttonIos : radius.buttonAndroid,
  buttonSmRadius: os === 'ios' ? radius.buttonSmIos : radius.buttonSmAndroid,
})
