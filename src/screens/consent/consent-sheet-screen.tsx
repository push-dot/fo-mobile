import { router, useNavigation } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Sheet, SheetScroll, Text } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { APP_TERMS_VIEW_ROUTE } from '@/features/auth'
import { CONSENT_DETAIL_LABEL, CONSENT_LATER_LABEL, useConsentModal } from '@/features/consent'
import { CHOICE_HANDOFF_MS } from '@/shared/navigation'
import { CONSENT_SHEET_SCREEN_LAYOUT, PRIVACY_TERM } from './constants'
import { spacing } from '@/theme'

const ConsentSheetScreen = () => {
  const request = useConsentModal((s) => s.request)
  const bound = useSheetScrollMax()
  const agreed = useRef(false)
  const onLater = request?.onLater
  const required = !!request && !onLater
  const onClose = onLater ?? request?.onDismiss
  const navigation = useNavigation()
  useEffect(() => {
    if (!request) router.back()
  }, [request])
  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !required })
  }, [navigation, required])
  useEffect(
    () => () => {
      if (!agreed.current) onClose?.()
    },
    [onClose],
  )
  if (!request) return null
  const agree = () => {
    if (agreed.current) return
    agreed.current = true
    router.back()
    setTimeout(request.onAgree, CHOICE_HANDOFF_MS)
  }
  return (
    <Sheet onLayout={bound.onSheetLayout} gap={spacing[3]} layout={{ actionGap: spacing[3], secondaryGap: spacing[2] }} action={{ label: request.agree, onPress: agree }} secondary={required ? undefined : { label: CONSENT_LATER_LABEL, onPress: () => router.back() }}>
      <View style={styles.body}>
        <Text v="h2" accessibilityRole="header" style={styles.title}>
          {request.title}
        </Text>
        <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
          <Text v="b2" color="t2">
            {request.body}
          </Text>
        </SheetScroll>
      </View>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={CONSENT_DETAIL_LABEL}
        hitSlop={CONSENT_SHEET_SCREEN_LAYOUT.pressableHitSlop}
        onPress={() => router.push({ pathname: APP_TERMS_VIEW_ROUTE, params: { term: PRIVACY_TERM } })}
        style={styles.detail}
      >
        <Text v="c1" weight="600" style={styles.underline}>
          {CONSENT_DETAIL_LABEL}
        </Text>
      </Pressable>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  body: { gap: theme.spacing[3] },
  title: { paddingTop: theme.spacing[1] },
  scroll: (maxHeight: number | undefined) => ({ maxHeight }),
  detail: { alignSelf: 'flex-start', marginTop: CONSENT_SHEET_SCREEN_LAYOUT.detailMarginTop },
  underline: { textDecorationLine: 'underline' },
}))

export default ConsentSheetScreen
