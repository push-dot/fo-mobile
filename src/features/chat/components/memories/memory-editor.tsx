import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, TextField } from '@/shared/components'
import { useRemoveMemory, useUpdateMemory } from '@/features/my'
import { MEMORIES_COPY, MEMORY_MAX } from '../../constants'
import { memoryDraft } from '../../utils/memories'
import type { MemoryEditorProps } from '../../types'

const MemoryEditor = ({ memory, onDone }: MemoryEditorProps) => {
  const [text, setText] = useState(memory.text)
  const update = useUpdateMemory()
  const remove = useRemoveMemory()
  const next = memoryDraft(text, memory.text)
  const save = () => {
    if (!next) return
    update.mutate({ id: memory.id, text: next })
    onDone()
  }
  const drop = () => {
    remove.mutate(memory.id)
    onDone()
  }
  return (
    <View style={styles.editor}>
      <TextField value={text} onChangeText={setText} multiline max={MEMORY_MAX} autoFocus accessibilityLabel={MEMORIES_COPY.title} />
      <View style={styles.actions}>
        <Button label={MEMORIES_COPY.remove} size="sm" variant="secondary" onPress={drop} style={styles.remove} />
        <Button label={MEMORIES_COPY.cancel} size="sm" variant="secondary" onPress={onDone} />
        <Button label={MEMORIES_COPY.save} size="sm" onPress={save} disabled={!next} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  editor: { paddingVertical: theme.spacing[3], gap: theme.spacing[2] },
  actions: { flexDirection: 'row', gap: theme.spacing[2] },
  remove: { marginRight: 'auto' },
}))

export default MemoryEditor
