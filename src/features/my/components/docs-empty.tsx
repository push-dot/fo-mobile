import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, EmptyArea, Text } from '@/shared/components'
import { ROUTES } from '@/shared/navigation/routes'
import { DOCS_EMPTY_INSET, DOCS_TAB_COPY, DOCS_EMPTY_LAYOUT } from '../constants'
import type { DocsEmptyProps } from '../types'

const DocsEmpty = ({ onUpload }: DocsEmptyProps) => (
  <EmptyArea style={styles.empty}>
    <Text v="h2" style={styles.center}>
      {DOCS_TAB_COPY.emptyTitle}
    </Text>
    <Text v="b2" color="t3" style={styles.center}>
      {DOCS_TAB_COPY.emptyBody}
    </Text>
    <View style={styles.actions}>
      <Button label={DOCS_TAB_COPY.fromChat} onPress={() => router.push(ROUTES.pushBot)} />
      <Button label={DOCS_TAB_COPY.upload} variant="secondary" onPress={onUpload} />
    </View>
  </EmptyArea>
)

const styles = StyleSheet.create((theme) => ({
  empty: { flex: 1, alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: DOCS_EMPTY_INSET },
  center: { textAlign: 'center' },
  actions: { alignSelf: 'stretch', gap: theme.spacing[2], marginTop: DOCS_EMPTY_LAYOUT.actionsMarginTop },
}))

export default DocsEmpty
