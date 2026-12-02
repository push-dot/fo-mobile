import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import Glass from './glass'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import GlassActionButton from './glass-action-button'
import type { GlassButtonProps } from './types'
import { GLASS_ACTION } from './constants'

const GlassButton = ({ actions, filled, iconSize, circle }: GlassButtonProps) => {
  const single = actions.length === 1
  const solid = filled || (circle && Platform.OS === 'android')
  const { button } = useXlChrome()
  const row = (
    <View style={[styles.row, single && styles.rowSingle]}>
      {actions.map((a) => (
        <GlassActionButton key={a.icon} a={a} width={single ? button : GLASS_ACTION.width} iconSize={iconSize ?? (filled ? GLASS_ACTION.filledIconSize : GLASS_ACTION.iconSize)} filled={solid} />
      ))}
    </View>
  )
  if (solid || Platform.OS === 'android') return row
  return (
    <Glass interactive style={styles.shape(button)}>
      {row}
    </Glass>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.spacing[1] },
  rowSingle: { paddingHorizontal: 0 },
  shape: (button: number) => ({ borderRadius: theme.radius.pill, minWidth: button, height: button, justifyContent: 'center' }),
}))

export default GlassButton
