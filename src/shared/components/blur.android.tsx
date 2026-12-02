import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { BlurProps } from './types'
import { BLUR_VEIL_OPACITY } from './constants'

const Blur = ({ style }: BlurProps) => <View style={[styles.veil, style]} />

const styles = StyleSheet.create((theme) => ({
  veil: { backgroundColor: theme.colors.bg, opacity: BLUR_VEIL_OPACITY },
}))

export default Blur
