import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon } from '../../../shared/components'

const ProfileAction = ({ icon, label, onPress, disabled }: { icon: 'share' | 'paper'; label: string; onPress: () => void; disabled?: boolean }) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} hitSlop={4} style={styles.button}>
    <Icon name={icon} size={22} color={disabled ? 't3' : 't1'} />
  </Pressable>
)

const styles = StyleSheet.create({
  button: { height: 44, minWidth: 40, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center' },
})

export default ProfileAction
