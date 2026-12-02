import { router } from 'expo-router'
import { View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useAccessToken } from '@/features/auth'
import { APPLIED_LABEL, APPLY_LABEL, DETAIL_CTA_HEIGHT, SEND_TO_BOT, SHARE_LABEL, bookmarkLabel, postingShareMessage, postingWebPath, usePosting, useToggleBookmark } from '@/features/jobs'
import { DetailWebView } from '@/features/web-detail'
import { Button, CtaBar, FloatingHeader, NativeTopBar } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { useNativeTopBarInset } from '@/shared/hooks/use-native-top-bar-inset'
import { shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { botPickPath, ROUTES } from '@/shared/navigation/routes'
import type { PostingDetailScreenProps } from './types'
import { ACTION_ICON } from './constants'

const PostingDetailScreen = ({ id, from }: PostingDetailScreenProps) => {
  const token = useAccessToken()
  const { data: p, dataUpdatedAt } = usePosting(id)
  const toggleBookmark = useToggleBookmark()
  const floating = useFloatingHeader()
  const { onHeight } = floating
  const inset = useNativeTopBarInset(floating.inset)
  const { top, bottom } = useSafeAreaInsets()

  return (
    <View style={styles.screen}>
      <DetailWebView token={token} path={postingWebPath(id)} from={from} seed={p && { data: p, updatedAt: dataUpdatedAt }} inset={{ top: inset + top, bottom: DETAIL_CTA_HEIGHT + bottom }} onScroll={floating.onScroll} />
      <FloatingHeader scrolled={floating.scrolled} onHeight={onHeight}>
        <NativeTopBar
          transparent
          onBack={() => router.back()}
          actions={[
            { icon: ACTION_ICON.bookmark, label: bookmarkLabel(p?.bookmarked), active: p?.bookmarked, disabled: !p, onPress: () => p && toggleBookmark(p) },
            { icon: ACTION_ICON.share, label: SHARE_LABEL, disabled: !p, onPress: () => p && void shareMessage({ message: postingShareMessage(WEB_BASE_URL, p.id, p) }) },
          ]}
        />
      </FloatingHeader>
      <CtaBar light>
        <Button label={SEND_TO_BOT} variant="secondary" onPress={() => router.push(botPickPath({ kind: 'posting', id }))} />
        <Button label={p?.applied ? APPLIED_LABEL : APPLY_LABEL} disabled={!p} pending={p?.applied} onPress={() => router.push({ pathname: ROUTES.apply, params: { postingId: id } })} style={styles.flex} />
      </CtaBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  flex: { flex: 1 },
}))

export default PostingDetailScreen
