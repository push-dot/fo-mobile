import { Platform, TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Glass, GlassButton, Icon, Text, TopBar } from '@/shared/components'
import { fontFor, useColors } from '@/theme'
import { useHardwareBack } from '@/shared/navigation'
import { FIND_COPY, FIND_BAR_LAYOUT, CHAT_ACTION_ICONS } from '../../constants'
import type { FindBarProps } from '../../types'

const ios = Platform.OS === 'ios'

const FindBar = ({ query, label, onQuery, onStep, onClose }: FindBarProps) => {
  const c = useColors()
  useHardwareBack(onClose)
  const field = (
    <View style={[styles.field, !ios && styles.fieldFill]}>
      <Icon name="search" size={FIND_BAR_LAYOUT.searchIconSize} color="t1" />
      <TextInput
        autoFocus
        value={query}
        onChangeText={onQuery}
        accessibilityRole="search"
        returnKeyType="search"
        accessibilityLabel={FIND_COPY.label}
        placeholder={FIND_COPY.label}
        placeholderTextColor={c.t3}
        style={styles.input}
      />
      <Text v="c1" weight="700" color="t3">
        {label}
      </Text>
    </View>
  )
  return (
    <TopBar
      backdrop="translucent"
      variant="tall"
      left={ios ? <Glass style={styles.glass}>{field}</Glass> : field}
      right={
        <>
          <GlassButton
            iconSize={FIND_BAR_LAYOUT.stepIconSize}
            actions={[
              { icon: CHAT_ACTION_ICONS.older, label: FIND_COPY.older, onPress: () => onStep('older') },
              { icon: CHAT_ACTION_ICONS.newer, label: FIND_COPY.newer, onPress: () => onStep('newer') },
            ]}
          />
          <GlassButton circle iconSize={FIND_BAR_LAYOUT.stepIconSize} actions={[{ icon: CHAT_ACTION_ICONS.close, label: FIND_COPY.close, onPress: onClose }]} />
        </>
      }
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  field: { height: FIND_BAR_LAYOUT.fieldHeight, borderRadius: theme.radius.pill, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: FIND_BAR_LAYOUT.fieldPaddingHorizontal, backgroundColor: 'transparent' },
  fieldFill: { backgroundColor: theme.colors.fill },
  input: { flex: 1, minWidth: 0, height: FIND_BAR_LAYOUT.inputHeight, padding: 0, ...fontFor('400'), fontSize: theme.type.b1.fontSize, letterSpacing: theme.type.b1.letterSpacing, color: theme.colors.t1 },
  glass: { height: FIND_BAR_LAYOUT.glassHeight, borderRadius: theme.radius.pill },
}))

export default FindBar
