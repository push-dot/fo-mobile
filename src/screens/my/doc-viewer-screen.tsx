import { router } from 'expo-router'
import { Platform, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useShareFile } from '@/features/chat'
import {
  DOC_COUNTER_BOTTOM,
  DOC_COUNTER_HEIGHT,
  DOC_VIEWER_COPY,
  docShareTarget,
  DOC_VIEWER_SKELETON_HEIGHT,
  docToProfilePath,
  pageCounter,
  ResumePaper,
  SCROLL_THROTTLE,
  useFileMenu,
  useResumeDraft,
  useSource,
  useUndoRemove,
} from '@/features/my'
import { CtaBar, Button, FloatingHeader, Skeleton, Text, NativeTopBar } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { displayName } from '@/shared/utils'
import { onAccent, scrimPill, spacing } from '@/theme'
import { botPickPath } from '@/shared/navigation/routes'
import type { DocViewerScreenProps } from './types'
import { DOC_VIEWER_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const DocViewerScreen = ({ id }: DocViewerScreenProps) => {
  const insets = useSafeAreaInsets()
  const floating = useFloatingHeader()
  const { scrolled, onHeight, onScroll } = floating
  const inset = Platform.OS === 'ios' ? 0 : floating.inset
  const doc = useSource(id)
  const share = useShareFile()
  const draft = useResumeDraft(id)
  useUndoRemove(() => router.back())
  const s = doc.data
  const openMenu = useFileMenu(s)
  const d = draft.data

  return (
    <View style={styles.screen}>
      <FloatingHeader scrolled={scrolled} onHeight={onHeight}>
      <NativeTopBar
        transparent
        title={s ? displayName(s.fileName) : DOC_VIEWER_COPY.title}
        onBack={() => router.back()}
        actions={[
          { icon: ACTION_ICON.share, label: DOC_VIEWER_COPY.share, onPress: () => {
            const target = docShareTarget(id, s, doc.isError)
            if (target) share.mutate(target)
          } },
          { icon: ACTION_ICON.more, label: DOC_VIEWER_COPY.more, onPress: openMenu },
        ]}
      />
      </FloatingHeader>
      <ScrollView contentInsetAdjustmentBehavior="automatic" onScroll={onScroll} scrollEventThrottle={SCROLL_THROTTLE} contentContainerStyle={styles.content(inset)}>
        {d ? (
          <ResumePaper d={d} />
        ) : draft.isPending ? (
          <Skeleton width="100%" height={DOC_VIEWER_SKELETON_HEIGHT} radius={0} />
        ) : (
          <Text v="b2" color="t3" style={styles.empty}>
            {DOC_VIEWER_COPY.empty}
          </Text>
        )}
      </ScrollView>
      {d?.pageCount ? (
        <View style={styles.counter(insets.bottom)}>
          <Text v="c1" weight="600" style={styles.counterLabel}>
            {pageCounter(d.pageCount)}
          </Text>
        </View>
      ) : null}
      <CtaBar>
        <Button
          label={DOC_VIEWER_COPY.sendToBot}
          variant="secondary"
          onPress={() => router.push(botPickPath({ kind: 'file', id }))}
        />
        <Button label={DOC_VIEWER_COPY.toProfile} onPress={() => router.push(docToProfilePath(id))} style={styles.flex} />
      </CtaBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg2 },
  content: (inset: number) => ({ paddingTop: inset, paddingBottom: DOC_VIEWER_SCREEN_LAYOUT.contentPaddingBottom }),
  empty: { marginTop: DOC_VIEWER_SCREEN_LAYOUT.emptyMarginTop, textAlign: 'center' },
  counter: (bottom: number) => ({
    position: 'absolute',
    bottom: bottom + DOC_COUNTER_BOTTOM,
    alignSelf: 'center',
    height: DOC_COUNTER_HEIGHT,
    paddingHorizontal: spacing[3],
    borderRadius: DOC_COUNTER_HEIGHT / 2,
    justifyContent: 'center',
    backgroundColor: scrimPill,
    zIndex: DOC_VIEWER_SCREEN_LAYOUT.counterZIndex,
  }),
  counterLabel: { color: onAccent },
  flex: { flex: 1 },
}))

export default DocViewerScreen
