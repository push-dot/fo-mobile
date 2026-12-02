import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button } from '@/shared/components'
import { SHEET_LAYOUT } from '@/shared/components/constants'
import { PILL_HEIGHT } from './constants'
import type { ChoiceButtonsProps } from './types'

const ChoiceButtons = ({ items, run, secondaryStyle }: ChoiceButtonsProps) => (
  <View style={styles.buttons}>
    {items.map((item, i) => (
      <Button
        key={item.label}
        label={item.label}
        variant={i === 0 ? 'primary' : 'secondary'}
        weight="700"
        onPress={() => run(item.onPress)}
        style={[styles.pill, i === 0 ? null : secondaryStyle]}
      />
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  buttons: { gap: theme.spacing[2], marginTop: SHEET_LAYOUT.buttonsTop },
  pill: { minHeight: PILL_HEIGHT, borderRadius: PILL_HEIGHT / 2 },
}))

export default ChoiceButtons
