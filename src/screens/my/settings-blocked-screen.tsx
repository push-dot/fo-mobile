import { router } from 'expo-router'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import { BLOCKED_COPY, BlockedRow, OFFER_FAILED, RETRY_LABEL, useBlocked } from '@/features/my'
import { SettingsGroup, HeaderSpacer, NativeTopBar, StatusNote, Text } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { HIT_TARGET } from '@/theme'

const SettingsBlockedScreen = () => {
  const { data, isPending, refetch } = useBlocked()
  const rows = data?.data
  return (
    <View style={styles.screen}>
      <NativeTopBar title={BLOCKED_COPY.title} onBack={() => router.back()} />
      {isPending ? (
        <>
          <HeaderSpacer />
          <ActivityIndicator style={styles.spinner} />
        </>
      ) : !rows ? (
        <StatusNote lines={[OFFER_FAILED]} action={{ label: RETRY_LABEL, onPress: () => void refetch() }} anchored />
      ) : rows.length === 0 ? (
        <StatusNote lines={[BLOCKED_COPY.empty]} anchored />
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
          <Text v="b2" color="t3" style={styles.intro}>
            {BLOCKED_COPY.intro}
          </Text>
          <SettingsGroup note={BLOCKED_COPY.note}>
            {rows.map((b) => (
              <BlockedRow key={b.user.id} b={b} />
            ))}
          </SettingsGroup>
        </ScrollView>
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  spinner: { marginTop: theme.spacing[6] },
  content: { paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5], paddingBottom: HIT_TARGET },
  intro: { paddingHorizontal: theme.spacing[1], paddingBottom: theme.spacing[4] },
}))

export default SettingsBlockedScreen
