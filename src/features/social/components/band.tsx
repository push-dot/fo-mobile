import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BAND_HEIGHT } from '../constants'
import type { BandProps } from '../types'

const Band = ({ style }: BandProps) => <View style={[styles.band, style]} />

const styles = StyleSheet.create((theme) => ({
  band: { height: BAND_HEIGHT, backgroundColor: theme.colors.bg2 },
}))

export default Band
