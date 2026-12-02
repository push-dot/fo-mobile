import { router } from 'expo-router'
import { Platform, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useAccessToken, useSessionUser, useSessionUserId } from '@/features/auth'
import { useIsCompanyVerified } from '@/features/my'
import { ACTION_BUTTON, ProfileDetailActions, profileWebPath, useProfileBarItems, useProfileDetail } from '@/features/hub'
import { DetailWebView } from '@/features/web-detail'
import { OwnProfileTab } from '@/features/chat'
import { FloatingHeader, Glass, NativeTopBar } from '@/shared/components'
import { useFloatingHeader } from '@/shared/hooks/use-floating-header'
import { useNativeTopBarInset } from '@/shared/hooks/use-native-top-bar-inset'
import type { ProfileDetailScreenProps } from './types'

const ProfileDetailScreen = ({ id, from }: ProfileDetailScreenProps) => {
  const token = useAccessToken()
  const verified = useIsCompanyVerified()
  const d = useProfileDetail(id, { id: useSessionUserId(), user: useSessionUser(), verified })
  const floating = useFloatingHeader()
  const { onHeight } = floating
  const inset = useNativeTopBarInset(floating.inset)
  const { top } = useSafeAreaInsets()

  const actions = (
    <ProfileDetailActions ready={!!d.profile} self={d.self} following={d.following} offer={d.offer} onFollow={d.toggleFollow} onShare={d.share} onPropose={d.propose} />
  )

  const items = useProfileBarItems(d)

  return (
    <View style={styles.screen}>
      {d.self ? null : (
        <DetailWebView token={token} path={profileWebPath(id)} from={from} seed={d.profile && { data: d.profile, updatedAt: d.dataUpdatedAt }} inset={{ top: inset + top, bottom: 0 }} onScroll={floating.onScroll} />
      )}
      <FloatingHeader scrolled={floating.scrolled} onHeight={onHeight}>
        <NativeTopBar transparent onBack={() => router.back()} items={items} right={Platform.OS === 'ios' ? <Glass interactive style={styles.glass}>{actions}</Glass> : actions} />
      </FloatingHeader>
      {d.self ? (
        <ScrollView contentContainerStyle={styles.own(inset + top)}>
          <OwnProfileTab />
        </ScrollView>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  glass: { borderRadius: ACTION_BUTTON.radius, height: ACTION_BUTTON.height, justifyContent: 'center' },
  own: (paddingTop: number) => ({ paddingTop, paddingBottom: theme.spacing[6] }),
}))

export default ProfileDetailScreen
