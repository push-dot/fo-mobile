import { Platform, PlatformColor, Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { TEXT_ACTION_HIT, TEXT_ACTION_MIN_HEIGHT, TEXT_ACTION_MIN_WIDTH } from '../constants'
import type { TextActionProps } from '../types'

const TextAction = ({
  label,
  bold,
  onPress,
}: TextActionProps) => {
  const android = Platform.OS === 'android'
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      hitSlop={TEXT_ACTION_HIT}
      style={[
        styles.action,
        android ? styles.actionAndroid : styles.actionIos,
        !android && bold && styles.actionIosBold,
      ]}
    >
      <Text
        v={android ? 'b1' : 'h3'}
        weight={android ? (bold ? '700' : '500') : bold ? '600' : '400'}
        style={android ? styles.actionLabelAndroid : styles.actionLabelIos}
      >
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  action: { minHeight: TEXT_ACTION_MIN_HEIGHT, justifyContent: 'center' },
  actionAndroid: { paddingHorizontal: theme.spacing[1] },
  actionIos: { minWidth: TEXT_ACTION_MIN_WIDTH, alignItems: 'flex-start' },
  actionIosBold: { alignItems: 'flex-end' },
  actionLabelAndroid: { color: theme.colors.acText },
  actionLabelIos: { color: PlatformColor('systemBlue') },
}))

export default TextAction
