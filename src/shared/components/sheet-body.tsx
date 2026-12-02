import { useNavigation } from 'expo-router'
import { useEffect, useId, useRef } from 'react'
import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import Button from './button'
import { GRABBER, SHEET_GAP, SHEET_SLIM_ACTION, SHEET_SLIM_ACTION_BOTTOM } from './constants'
import Text from './text'
import { mountSheet, sizeSheet } from '@/shared/stores/toast-sheets'
import type { BeforeRemoveNavigation, SheetBodyProps } from './types'

const SheetBody = ({ title, description, children, action, secondary, gap = SHEET_GAP, layout = {}, onLayout, full, homeInset = 0 }: SheetBodyProps) => {
  const { actionGap, secondaryGap, slimAction, bottomExtra = 0, topGap = gap } = layout
  const insets = useSafeAreaInsets()
  const android = Platform.OS === 'android'
  const id = useId()
  const closing = useRef(false)
  const navigation = useNavigation<BeforeRemoveNavigation>()
  useEffect(() => {
    if (!android) return
    const close = mountSheet(id, Platform.OS)
    const sub = navigation.addListener('beforeRemove', () => {
      closing.current = true
      close()
    })
    return () => (sub(), close())
  }, [android, id, navigation])
  return (
    <View
      onLayout={(e) => {
        if (android && !closing.current) sizeSheet(id, e.nativeEvent.layout.height)
        onLayout?.(e)
      }}
      style={[
        styles.body(
          android ? spacing[3] : spacing[3] + GRABBER.ios.height + topGap,
          android
            ? insets.bottom + spacing[3]
            : full
              ? homeInset + spacing[3]
              : (insets.bottom || (homeInset ? 0 : spacing[5])) + (slimAction ? SHEET_SLIM_ACTION_BOTTOM : 0) + bottomExtra,
          gap,
        ),
        (android || full) && styles.bodyWide,
        full && styles.fill,
      ]}
    >
      {android ? <View style={styles.grabber} /> : null}
      {title ? (
        <View style={styles.titles}>
          <Text v="h2" accessibilityRole="header">
            {title}
          </Text>
          {description ? (
            <Text v="b2" color="t3">
              {description}
            </Text>
          ) : null}
        </View>
      ) : null}
      {children}
      {action ? <Button label={action.label} onPress={action.onPress} disabled={action.disabled} pending={action.pending} style={[full ? styles.actionEnd : actionGap ? styles.gapTop(actionGap) : null, slimAction && styles.slimAction]} /> : null}
      {secondary ? <Button label={secondary.label} variant="secondary" onPress={secondary.onPress} style={[secondaryGap === undefined ? null : styles.gapTop(secondaryGap - gap), secondary.fill ? styles.secondaryFill(secondary.fill) : null]} /> : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  body: (paddingTop: number, paddingBottom: number, gap: number) => ({ paddingTop, paddingHorizontal: theme.spacing[4], paddingBottom, gap }),
  bodyWide: { paddingHorizontal: theme.spacing[5] },
  fill: { flex: 1 },
  grabber: { ...GRABBER.android, backgroundColor: theme.colors.deco, alignSelf: 'center' },
  titles: { gap: theme.spacing[1] },
  actionEnd: { marginTop: 'auto' },
  gapTop: (marginTop: number) => ({ marginTop }),
  slimAction: SHEET_SLIM_ACTION,
  secondaryFill: (backgroundColor: string) => ({ backgroundColor }),
}))

export default SheetBody
