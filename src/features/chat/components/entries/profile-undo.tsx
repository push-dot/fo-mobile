import { Alert, Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { useProfileUndo } from '../../api/hooks'
import { TRY_LATER, UNDO_FAILED, UNDO_LABEL, UNDONE_TEXT, PROFILE_UNDO_LAYOUT } from '../../constants'
import type { ProfileUndoProps } from '../../types'

const undoFailed = () => Alert.alert(UNDO_FAILED, TRY_LATER)

const ProfileUndo = ({ changeId }: ProfileUndoProps) => {
  const { gone, done, pending, undo } = useProfileUndo(changeId, { onError: undoFailed })
  if (gone) return null
  return done ? (
    <Text v="b2" color="t3">
      {UNDONE_TEXT}
    </Text>
  ) : (
    <Pressable accessibilityRole="button" accessibilityLabel={UNDO_LABEL} disabled={pending} onPress={undo} hitSlop={PROFILE_UNDO_LAYOUT.pressableHitSlop} style={styles.undo}>
      <Text v="b2" weight="600" color="acText">
        {UNDO_LABEL}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  undo: { alignSelf: 'flex-start' },
})

export default ProfileUndo
