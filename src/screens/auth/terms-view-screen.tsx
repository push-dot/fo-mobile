import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router, useLocalSearchParams } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import { LegalDocument, TERMS_VIEW_CLEARANCE, TERM_DOCUMENTS, TermAgreeBar, hasTermAgreement, isTermKey } from '@/features/auth'
import { NativeTopBar } from '@/shared/components'
import type { TermParams } from '@/shared/navigation/types'

const TermsViewScreen = () => {
  const { term } = useLocalSearchParams<TermParams>()
  const insets = useSafeAreaInsets()
  if (!isTermKey(term))
    return (
      <View style={styles.screen}>
        <NativeTopBar onBack={() => router.back()} />
      </View>
    )

  const hasCta = hasTermAgreement(term)

  return (
    <View style={styles.screen}>
      <NativeTopBar onBack={() => router.back()} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content(hasCta, insets.bottom)}>
        <LegalDocument document={TERM_DOCUMENTS[term]} />
      </ScrollView>
      {hasCta ? <TermAgreeBar term={term} /> : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: (hasCta: boolean, bottom: number) => ({
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[2],
    paddingBottom: hasCta ? TERMS_VIEW_CLEARANCE : theme.spacing[6] + bottom,
    gap: theme.spacing[6],
  }),
}))

export default TermsViewScreen
