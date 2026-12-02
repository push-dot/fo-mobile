import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GlassPressable, Icon, Text } from '@/shared/components'
import { useColors } from '@/theme'
import { newMessagesText } from '../../utils/copy'
import { NEW_MESSAGES_PILL_LAYOUT } from '../../constants'
import type { NewMessagesPillProps } from '../../types'

const NewMessagesPill = ({ count, onPress }: NewMessagesPillProps) => {
  const c = useColors()
  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <GlassPressable
        accessibilityRole="button"
        onPress={onPress}
        fill="glass"
        style={styles.pill}
        contentStyle={styles.content}
      >
        <Icon name="down" size={NEW_MESSAGES_PILL_LAYOUT.downIconSize} color={c.t1} />
        <Text v="c1" weight="600" color="t1" style={styles.label}>
          {newMessagesText(count)}
        </Text>
      </GlassPressable>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: theme.spacing[3], alignItems: 'center', zIndex: NEW_MESSAGES_PILL_LAYOUT.wrapZIndex },
  pill: { height: NEW_MESSAGES_PILL_LAYOUT.pillHeight, paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.pill, borderWidth: 1, borderColor: theme.colors.line },
  content: { gap: NEW_MESSAGES_PILL_LAYOUT.contentGap },
  label: { fontSize: NEW_MESSAGES_PILL_LAYOUT.labelFontSize },
}))

export default NewMessagesPill
