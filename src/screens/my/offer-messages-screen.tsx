import { router } from 'expo-router'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { OFFER_BLOCKED_COMPOSER, OFFER_COMPOSER_HEIGHT, OFFER_FAILED, OFFER_THREAD_COPY, OfferThreadItem, OfferThreadTitle, RETRY_LABEL, ThreadGap, useOffer, useOfferMenu, useOfferThread, useViewerBox, OFFER_SCROLL_PAD_BOTTOM, type ThreadItem } from '@/features/my'
import { Composer } from '@/features/chat'
import { Skeleton, StatusNote, Text, HeaderSpacer, NativeTopBar, composerPadding } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import type { OfferMessagesScreenProps } from './types'
import { OFFER_MESSAGES_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const OfferMessagesScreen = ({ id, box: hint }: OfferMessagesScreenProps) => {
  const insets = useSafeAreaInsets()
  const keyboardUp = useKeyboardHeight() > 0
  const [text, setText] = useState('')
  const [composerH, setComposerH] = useState(0)
  const { data: o, isError, refetch } = useOffer(id)
  const box = useViewerBox(o, hint)
  const menu = useOfferMenu(o, box)
  const thread = useOfferThread(id, o, box)

  if (!o || !thread.who) {
    return (
      <View style={styles.screen}>
        <NativeTopBar onBack={() => router.back()} />
        {isError ? (
          <StatusNote lines={[OFFER_FAILED]} action={{ label: RETRY_LABEL, onPress: () => void refetch() }} anchored />
        ) : (
          <View style={styles.loading}>
            <HeaderSpacer />
            <Skeleton width="100%" height={OFFER_MESSAGES_SCREEN_LAYOUT.skeletonHeight} />
            <Skeleton width="60%" height={OFFER_MESSAGES_SCREEN_LAYOUT.skeletonHeight2} />
          </View>
        )}
      </View>
    )
  }

  const renderItem = ({ item }: LegendListRenderItemProps<ThreadItem>) => (
    <OfferThreadItem item={item} offer={o} meId={thread.meId} composerH={composerH} onRetry={thread.retry} />
  )

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <NativeTopBar
        onBack={() => router.back()}
        titleView={<OfferThreadTitle who={thread.who} />}
        actions={menu ? [{ icon: ACTION_ICON.more, label: OFFER_THREAD_COPY.more, menu }] : undefined}
      />
      <LegendList
        recycleItems={false}
        data={thread.items}
        keyExtractor={(it) => it.key}
        getItemType={(it) => it.kind}
        renderItem={renderItem}
        extraData={composerH}
        ItemSeparatorComponent={ThreadGap}
        estimatedItemSize={OFFER_MESSAGES_SCREEN_LAYOUT.legendListEstimatedItemSize}
        alignItemsAtEnd
        initialScrollAtEnd
        maintainScrollAtEnd
        maintainVisibleContentPosition
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      />
      <View onLayout={(e) => setComposerH(e.nativeEvent.layout.height)} style={styles.composer(insets.bottom, keyboardUp)}>
        {thread.closed ? (
          <View accessibilityRole="alert" style={styles.closed}>
            <Text v="c1" color="t2" style={styles.center}>
              {OFFER_BLOCKED_COMPOSER}
            </Text>
          </View>
        ) : (
          <Composer
            tools={false}
            value={text}
            onChangeText={setText}
            placeholder={OFFER_THREAD_COPY.placeholder}
            sending={thread.sending}
            onSend={() => {
              thread.post(text.trim())
              setText('')
            }}
          />
        )}
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  loading: { gap: theme.spacing[4], padding: theme.spacing[5] },
  center: { textAlign: 'center' },
  list: { flexGrow: 1, paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5], paddingBottom: OFFER_SCROLL_PAD_BOTTOM },
  composer: (bottom: number, keyboardUp: boolean) => ({
    ...composerPadding(Platform.OS === 'ios', bottom, keyboardUp),
    backgroundColor: Platform.OS === 'ios' ? undefined : theme.colors.bg,
  }),
  closed: {
    minHeight: OFFER_COMPOSER_HEIGHT,
    borderRadius: OFFER_COMPOSER_HEIGHT / 2,
    paddingHorizontal: theme.spacing[4],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.fill,
  },
}))

export default OfferMessagesScreen
