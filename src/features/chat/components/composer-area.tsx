import { router } from 'expo-router'
import { useRef } from 'react'
import { View, type TextInputInstance } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { materialPickerPath } from '@/shared/navigation/routes'
import Composer from './composer-body'
import { insertMention, mentionQuery, startMention } from '../utils/mentions'
import MentionPopover from './mention-popover'
import { LOCAL_DRAFT } from '../constants'
import { clearDraft, detachDraft, setDraftText, useDraftStore } from '../stores'
import type { MentionItem, ComposerAreaProps } from '../types'

const ComposerArea = ({ botId, placeholder, onSend, working, onStop, above, inputRef, disabled }: ComposerAreaProps) => {
  const id = botId ?? LOCAL_DRAFT
  const draft = useDraftStore((s) => s.byBot[id])
  const text = draft?.text ?? ''
  const own = useRef<TextInputInstance>(null)
  const ref = inputRef ?? own
  const query = disabled ? null : mentionQuery(text)

  const change = (t: string) => setDraftText(id, t)
  const submit = () => {
    const value = text.trim()
    if (!value) return
    onSend(value, draft?.file ?? draft?.chip)
    clearDraft(id)
  }
  const pick = (m: MentionItem) => {
    change(insertMention(text, m.title))
  }

  return (
    <View style={styles.area}>
      {query !== null ? <MentionPopover query={query} onPick={pick} /> : above}
      <Composer
        inputRef={ref}
        value={text}
        onChangeText={change}
        onSend={submit}
        placeholder={placeholder}
        working={working}
        onStop={onStop}
        onAttach={() => router.push(materialPickerPath(botId))}
        onMention={() => (change(startMention(text)), ref.current?.focus())}
        attachment={draft?.file?.name ?? draft?.chip}
        onClearAttachment={() => detachDraft(id)}
        disabled={disabled}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  area: { gap: theme.spacing[2] },
}))

export default ComposerArea
