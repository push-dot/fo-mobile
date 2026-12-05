import { router } from 'expo-router'
import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fileSize, monthDay } from '@push/shared'
import { Icon, Spinner, Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { docPath } from '@/shared/navigation/routes'
import { useIngestState, useRetryIngest } from '../api/hooks'
import { DOCS_TAB_COPY, DOC_RETRY_HEIGHT, DOC_ROW_HIT, INGEST_TEXT, RETRY_LABEL, DOC_ROW_LAYOUT } from '../constants'
import { useFileMenu } from '../hooks'
import type { DocRowProps } from '../types'
import Row from './row'
import { LOCALE } from '@/shared/i18n'

const DocRow = ({ doc, live }: DocRowProps) => {
  const { reading, failed } = useIngestState(doc.jobId, live, doc.status)
  const retry = useRetryIngest(doc.jobId)
  const openMenu = useFileMenu(doc)
  const name = displayName(doc.fileName)
  return (
    <Row label={name} onPress={() => router.push(docPath(doc.id))}>
      <View style={styles.body}>
        <Text v="b1" weight="700" numberOfLines={1}>
          {name}
        </Text>
        <View style={styles.meta}>
          <Text v="c1" color="t3">
            {fileSize(doc.size)}
            {doc.createdAt ? ` · ${monthDay(doc.createdAt, LOCALE)}` : ''}
            {reading || failed ? ' · ' : ''}
          </Text>
          {reading && !failed ? (
            <View style={styles.spinner}>
              <Spinner color="t1" />
            </View>
          ) : null}
          {reading || failed ? (
            <Text v="c1" weight="700" color={failed ? 'red' : 't1'}>
              {failed ? INGEST_TEXT.failed : INGEST_TEXT.reading}
            </Text>
          ) : null}
        </View>
      </View>
      {failed ? (
        <Pressable accessibilityRole="button" onPress={retry} style={styles.retry}>
          <Text v="c1" weight="700">
            {RETRY_LABEL}
          </Text>
        </Pressable>
      ) : null}
      <Pressable accessibilityRole="button" accessibilityLabel={`${name} ${DOCS_TAB_COPY.more}`} onPress={openMenu} style={styles.more}>
        {Platform.OS === 'ios' ? <Icon name="sort" size={DOC_ROW_LAYOUT.sortIconSize} color="t1" /> : <Icon name="more" size={DOC_ROW_LAYOUT.moreIconSize} color="t3" />}
      </Pressable>
    </Row>
  )
}

const styles = StyleSheet.create((theme) => ({
  body: { flex: 1, minWidth: 0 },
  meta: { flexDirection: 'row', alignItems: 'center' },
  spinner: { marginRight: theme.spacing[1] },
  retry: { height: DOC_RETRY_HEIGHT, borderRadius: DOC_RETRY_HEIGHT / 2, paddingHorizontal: theme.spacing[3], justifyContent: 'center', backgroundColor: theme.colors.fill },
  more: { width: DOC_ROW_HIT, height: DOC_ROW_HIT, alignItems: 'center', justifyContent: 'center' },
}))

export default DocRow
