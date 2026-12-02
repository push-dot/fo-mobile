import { useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, SettingsGroup, StatusNote } from '@/shared/components'
import { askConfirm } from '@/shared/dialogs/alert'
import { useClearMemories, useMemories } from '@/features/my'
import { MEMORIES_COPY } from '../constants'
import BackButton from './back-button'
import MemoryEditor from './memories/memory-editor'
import MemoryRow from './memories/memory-row'
import Note from './note'
import PageModal from './page-modal'

const MemoriesPage = () => {
  const { data, isPending, refetch } = useMemories()
  const clear = useClearMemories()
  const [editing, setEditing] = useState<string | null>(null)
  const clearAll = () =>
    askConfirm({
      title: MEMORIES_COPY.clearTitle,
      body: MEMORIES_COPY.clearBody,
      confirm: MEMORIES_COPY.clear,
      danger: true,
      onConfirm: () => {
        setEditing(null)
        clear.mutate()
      },
    })
  return (
    <PageModal title={MEMORIES_COPY.title} tight left={<BackButton />}>
      {isPending ? (
        <ActivityIndicator style={styles.spinner} />
      ) : !data ? (
        <StatusNote lines={[MEMORIES_COPY.failed]} action={{ label: MEMORIES_COPY.retry, onPress: () => void refetch() }} anchored />
      ) : data.length === 0 ? (
        <StatusNote lines={[MEMORIES_COPY.emptyTitle, MEMORIES_COPY.emptyBody]} anchored />
      ) : (
        <>
          <Note spaced>{MEMORIES_COPY.intro}</Note>
          <View style={styles.group}>
            <SettingsGroup note={MEMORIES_COPY.editHint}>
              {data.map((m) =>
                editing === m.id ? (
                  <MemoryEditor key={m.id} memory={m} onDone={() => setEditing(null)} />
                ) : (
                  <MemoryRow key={m.id} memory={m} onPress={() => setEditing(m.id)} />
                ),
              )}
            </SettingsGroup>
          </View>
          <View style={styles.action}>
            <Button label={MEMORIES_COPY.clear} variant="secondary" onPress={clearAll} disabled={clear.isPending} />
          </View>
        </>
      )}
    </PageModal>
  )
}

const styles = StyleSheet.create((theme) => ({
  spinner: { marginTop: theme.spacing[6] },
  group: { paddingHorizontal: theme.spacing[5] },
  action: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[4] },
}))

export default MemoriesPage
