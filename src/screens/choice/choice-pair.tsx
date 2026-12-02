import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button } from '@/shared/components'
import { PAIR_TOP, PILL_HEIGHT } from './constants'
import type { ChoicePairProps } from './types'

const ChoicePair = ({ closeLabel, onClose, label, onPress, secondaryStyle }: ChoicePairProps) => (
  <View style={styles.pair}>
    <Button label={closeLabel} variant="secondary" onPress={onClose} style={[styles.pairButton, secondaryStyle]} />
    <Button label={label} onPress={onPress} style={styles.pairButton} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  pair: { flexDirection: 'row', gap: theme.spacing[2], marginTop: PAIR_TOP },
  pairButton: { flex: 1, minHeight: PILL_HEIGHT, borderRadius: PILL_HEIGHT / 2 },
}))

export default ChoicePair
