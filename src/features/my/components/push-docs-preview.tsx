import { router } from 'expo-router'
import { Pressable, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { useMyApplications } from '../api/hooks'
import { DOCS_PUSH_PREVIEW, MY_ROUTES, PUSH_DOCS_TITLE, PUSH_DOCS_PREVIEW_LAYOUT } from '../constants'
import type { PushDocsPreviewProps } from '../types'
import { pushSeeAll } from '../utils'
import PushCard from './push-card'

const PushDocsPreview = ({ docs }: PushDocsPreviewProps) => {
  const apps = useMyApplications()
  return (
    <>
      <View style={styles.head}>
        <Text v="h2" accessibilityRole="header">
          {PUSH_DOCS_TITLE}
        </Text>
        <Pressable accessibilityRole="button" hitSlop={PUSH_DOCS_PREVIEW_LAYOUT.pressableHitSlop} onPress={() => router.push(MY_ROUTES.pushDocs)}>
          <Text v="c1" weight="600" color="t2">
            {pushSeeAll(docs.length)}
          </Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.cards}>
        {docs.slice(0, DOCS_PUSH_PREVIEW).map((d) => (
          <PushCard key={d.id} doc={d} application={apps.data?.data.find((a) => a.id === d.applicationId) ?? null} />
        ))}
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  head: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingTop: theme.spacing[6],
    paddingBottom: theme.spacing[1],
    paddingHorizontal: theme.spacing[5],
  },
  scroll: { marginTop: PUSH_DOCS_PREVIEW_LAYOUT.scrollMarginTop },
  cards: { gap: theme.spacing[3], paddingHorizontal: theme.spacing[5], paddingTop: 1, paddingBottom: theme.spacing[2] },
}))

export default PushDocsPreview
