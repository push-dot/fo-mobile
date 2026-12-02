import { LegendList } from '@legendapp/list/react-native'
import { useIsFocused } from 'expo-router'
import { ActivityIndicator, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button } from '@/shared/components'
import { useDocuments, useSources } from '../api/hooks'
import { DOCS_TAB_COPY, UPLOADS_TITLE, UPLOADS_TITLE_TOP, DOCS_TAB_LAYOUT } from '../constants'
import { useImportMenu, useImportRequest, usePickResume, useUndoRemove, useUpload } from '../hooks'
import type { DocItem, ScrollUnderBar } from '../types'
import DocRow from './doc-row'
import DocsEmpty from './docs-empty'
import DocsShell from './docs-shell'
import ListTitle from './list-title'
import PushDocsPreview from './push-docs-preview'
import UploadRow from './upload-row'

const DocsTab = ({ top = 0, onScroll, lead }: ScrollUnderBar) => {
  const focused = useIsFocused()
  const { data, isLoading } = useSources()
  const push = useDocuments()
  const hidden = useUndoRemove()
  const { upload, start, cancel } = useUpload()
  const pickResume = usePickResume()
  const showImportMenu = useImportMenu()
  const pickFile = () => void pickResume().then((file) => file && start(file))
  useImportRequest(pickFile)
  const renderDoc = ({ item }: DocItem) => <DocRow doc={item} live={focused} />

  if (isLoading)
    return (
      <DocsShell top={top} onScroll={onScroll} lead={lead}>
        <ActivityIndicator style={styles.loading} />
      </DocsShell>
    )
  const docs = (data?.data ?? []).filter((d) => !hidden.includes(d.id))
  const pushDocs = push.data?.data ?? []
  if (docs.length === 0 && pushDocs.length === 0 && !upload && !push.isLoading) return (
      <DocsShell top={top} onScroll={onScroll} lead={lead}>
        <DocsEmpty onUpload={pickFile} />
      </DocsShell>
    )

  return (
    <View style={styles.screen}>
      <LegendList
        recycleItems={false}
        data={docs}
        keyExtractor={(d) => d.id}
        renderItem={renderDoc}
        estimatedItemSize={DOCS_TAB_LAYOUT.legendListEstimatedItemSize}
        extraData={focused}
        contentInsetAdjustmentBehavior="automatic"
        onScroll={onScroll}
        scrollEventThrottle={DOCS_TAB_LAYOUT.legendListScrollEventThrottle}
        contentContainerStyle={styles.list(top)}
        ListHeaderComponent={
          <>
            {lead}
            {pushDocs.length > 0 ? <PushDocsPreview docs={pushDocs} /> : null}
            <ListTitle title={UPLOADS_TITLE} count={docs.length + (upload ? 1 : 0)} top={UPLOADS_TITLE_TOP} />
            {upload ? <UploadRow upload={upload} onCancel={cancel} /> : null}
          </>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Button label={DOCS_TAB_COPY.register} onPress={() => !upload && showImportMenu()} />
          </View>
        }
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  loading: { marginTop: DOCS_TAB_LAYOUT.loadingMarginTop },
  screen: { flex: 1 },
  list: (top: number) => ({ paddingTop: top, paddingBottom: theme.spacing[6] }),
  footer: { paddingTop: theme.spacing[5], paddingHorizontal: theme.spacing[5] },
}))

export default DocsTab
