import { router } from 'expo-router'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { countLabel, listTotal, ListSkeleton, PUSH_DOCS_TITLE, PushDocLine, useDocuments, useMyApplications } from '@/features/my'
import { Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { PUSH_DOCS_SCREEN_LAYOUT } from './constants'

const PushDocsScreen = () => {
  const insets = useSafeAreaInsets()
  const { data, isLoading } = useDocuments()
  const apps = useMyApplications().data?.data ?? []
  const docs = data?.data ?? []
  return (
    <View style={styles.screen}>
      <NativeTopBar title={PUSH_DOCS_TITLE} onBack={() => router.back()} />
      {isLoading ? (
        <>
          <HeaderSpacer />
          <ListSkeleton />
        </>
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content(insets.bottom)}>
          <Text v="c1" weight="600" color="t2" style={styles.count}>
            {countLabel(listTotal(data, docs.length))}
          </Text>
          {docs.map((doc) => (
            <PushDocLine key={doc.id} doc={doc} application={apps.find((a) => a.id === doc.applicationId) ?? null} />
          ))}
        </ScrollView>
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: (bottom: number) => ({ gap: theme.spacing[3], paddingHorizontal: theme.spacing[5], paddingBottom: bottom + theme.spacing[6] }),
  count: { paddingTop: theme.spacing[2] + PUSH_DOCS_SCREEN_LAYOUT.countPaddingTop, lineHeight: theme.type.b1.lineHeight, marginBottom: PUSH_DOCS_SCREEN_LAYOUT.countMarginBottom },
}))

export default PushDocsScreen
