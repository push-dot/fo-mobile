import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon } from '@/shared/components'
import { ACTION_BUTTON, PROFILE_ACTION_LAYOUT } from '../constants'
import type { ProfileActionProps } from '../types'

const ProfileAction = ({ icon, label, onPress, disabled }: ProfileActionProps) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} hitSlop={PROFILE_ACTION_LAYOUT.pressableHitSlop} style={styles.button}>
    <Icon name={icon} size={ACTION_BUTTON.icon} color={disabled ? 't3' : 't1'} />
  </Pressable>
)

const styles = StyleSheet.create({
  button: { height: ACTION_BUTTON.height, minWidth: ACTION_BUTTON.minWidth, paddingHorizontal: ACTION_BUTTON.paddingX, alignItems: 'center', justifyContent: 'center' },
})

export default ProfileAction
