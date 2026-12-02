import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { selectedRing } from '@/theme'
import { Text } from '@/shared/components'
import Pick from '../pick'
import type { OptionCardProps } from '../../types'

const OptionCard = ({ item, on, grid, flat, onPress }: OptionCardProps) => (
  <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={onPress} style={[styles.option, grid && styles.optionGrid, on ? styles.optionOn : styles.ringOff]}>
    <Pick on={on} square />
    <View style={[styles.optionText, !(item.meta || flat) && styles.optionTextPad]}>
      <Text v="b1" weight="700">
        {item.title}
      </Text>
      {item.sub ? (
        <Text v="c1" color="t2">
          {item.sub}
        </Text>
      ) : null}
      {item.meta ? (
        <Text v="c2" color="t3">
          {item.meta}
        </Text>
      ) : null}
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  option: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3], padding: theme.spacing[4] - selectedRing(theme.colors).borderWidth, borderRadius: theme.radius.card },
  optionGrid: { flexGrow: 1, flexBasis: '48%' },
  optionOn: { borderRadius: theme.radius.md, ...selectedRing(theme.colors) },
  ringOff: { backgroundColor: theme.colors.bg2, borderWidth: selectedRing(theme.colors).borderWidth, borderColor: 'transparent' },
  optionText: { flex: 1, gap: theme.spacing[1] },
  optionTextPad: { paddingBottom: theme.spacing[1] },
}))

export default OptionCard
