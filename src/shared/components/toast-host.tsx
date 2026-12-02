import { useEffect, useState } from 'react'
import { AccessibilityInfo, Animated, Platform, PlatformColor, View, type ColorValue } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { palette, toast as toastColor, useColors, useThemeMode } from '@/theme'
import { TOAST_ACTION_HEIGHT, TOAST_BOTTOM_GAP, TOAST_IOS_PAD, TOAST_SHAPE, TOAST_SHEET_GAP, TOAST_SLIDE, TOAST_IOS_LINE_HEIGHT } from './constants'
import GlassPressable from './glass-pressable'
import Text from './text'
import { useHostedToast } from '@/shared/stores/toast-hosts'
import { topSheet, useToastSheets } from '@/shared/stores/toast-sheets'
import { hideToast, toastDuration } from '@/shared/stores/toast-store'
import ToastSurface from './toast-surface'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'

const ios = Platform.OS === 'ios'

const ToastHost = () => {
  const toast = useHostedToast()
  const sheet = useToastSheets(topSheet)
  const insets = useSafeAreaInsets()
  const c = useColors()
  const still = useReduceMotion()
  const dark = useThemeMode() === 'dark'
  const ink = ios ? { text: c.t1, action: PlatformColor('systemBlue') } : { text: c.bg, action: dark ? palette.light.acText : toastColor.androidAction }
  const [shown] = useState(() => new Animated.Value(0))
  useEffect(() => {
    if (!toast) return
    let timer: ReturnType<typeof setTimeout> | undefined
    let live = true
    shown.setValue(0)
    Animated.spring(shown, { toValue: 1, useNativeDriver: true }).start()
    if (ios) AccessibilityInfo.announceForAccessibility(toast.message)
    const base = toastDuration(toast)
    void AccessibilityInfo.getRecommendedTimeoutMillis(base).then((ms) => {
      if (live) timer = setTimeout(() => hideToast(toast.id), Math.max(base, ms))
    })
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [toast, shown])
  if (!toast) return null
  const translateY = shown.interpolate({ inputRange: [0, 1], outputRange: [still ? 0 : ios ? TOAST_SLIDE.ios : TOAST_SLIDE.android, 0] })
  const motion = { opacity: ios ? 1 : shown, transform: [{ translateY }] }
  const act = () => {
    toast.action?.onPress()
    hideToast(toast.id)
  }
  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      pointerEvents={toast.action ? 'box-none' : 'none'}
      style={[
        styles.toast,
        ios ? styles.top(insets.top + TOAST_SHAPE[ios ? 'ios' : 'android'].top) : styles.bottom(sheet ? sheet + TOAST_SHEET_GAP : insets.bottom + (toast.bottom ?? TOAST_BOTTOM_GAP)),
        motion,
      ]}
    >
      <ToastSurface radius={TOAST_SHAPE[ios ? 'ios' : 'android'].radius} shadow={TOAST_SHAPE[ios ? 'ios' : 'android'].shadow}>
        <View pointerEvents="box-none" style={[styles.row, ios && styles.rowIos, !!toast.action && !ios && styles.rowAction]}>
          <Text v="b2" weight="600" pointerEvents="none" style={[styles.ink(ink.text), styles.message, ios && styles.iosLine]}>
            {toast.message}
          </Text>
          {toast.action ? (
            <GlassPressable accessibilityRole="button" glass={false} fill={null} style={[styles.action, ios && styles.actionIos]} contentStyle={styles.actionContent} onPress={act}>
              <Text v="b2" weight={ios ? '600' : '700'} style={[styles.ink(ink.action), ios && styles.iosLine]}>
                {toast.action.label}
              </Text>
            </GlassPressable>
          ) : null}
        </View>
      </ToastSurface>
    </Animated.View>
  )
}

const styles = StyleSheet.create((theme) => ({
  toast: { position: 'absolute', left: theme.spacing[2], right: theme.spacing[2] },
  top: (top: number) => ({ top }),
  bottom: (bottom: number) => ({ bottom }),
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: TOAST_SHAPE[ios ? 'ios' : 'android'].minHeight, paddingLeft: theme.spacing[4], paddingRight: theme.spacing[4], paddingVertical: 0 },
  rowIos: { paddingLeft: theme.spacing[5], paddingVertical: TOAST_IOS_PAD },
  rowAction: { paddingRight: theme.spacing[2] },
  message: { flex: 1 },
  ink: (color: ColorValue) => ({ color }),
  iosLine: { lineHeight: TOAST_IOS_LINE_HEIGHT },
  action: { height: TOAST_ACTION_HEIGHT, borderRadius: theme.radius.sm },
  actionIos: { marginHorizontal: -theme.spacing[3] },
  actionContent: { paddingHorizontal: theme.spacing[3] },
}))

export default ToastHost
