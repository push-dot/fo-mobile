import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon } from '@/shared/components'
import { onAccent } from '@/theme'
import { PICK_LAYOUT } from '../constants'
import type { PickProps } from '../types'

const Pick = ({ on, square }: PickProps) => {
  if (square)
    return (
      <View style={[styles.square, on && styles.squareOn]}>
        {on ? <Icon name="check" size={PICK_LAYOUT.checkIconSize} color={onAccent} /> : null}
      </View>
    )
  return <View style={[styles.round, on && styles.roundOn]} />
}

const styles = StyleSheet.create((theme) => ({
  square: { width: PICK_LAYOUT.squareWidth, height: PICK_LAYOUT.squareHeight, borderRadius: PICK_LAYOUT.squareBorderRadius, alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', borderWidth: PICK_LAYOUT.squareBorderWidth, borderColor: theme.colors.t4 },
  squareOn: { backgroundColor: theme.colors.ac, borderWidth: 0 },
  round: { width: PICK_LAYOUT.roundWidth, height: PICK_LAYOUT.roundHeight, borderRadius: PICK_LAYOUT.roundBorderRadius, borderWidth: PICK_LAYOUT.roundBorderWidth, borderColor: theme.colors.t4 },
  roundOn: { borderWidth: PICK_LAYOUT.roundOnBorderWidth, borderColor: theme.colors.ac },
}))

export default Pick
