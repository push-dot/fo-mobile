import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GRID } from '../constants'

const GridGap = () => <View style={styles.gap} />

const styles = StyleSheet.create({
  gap: { height: GRID.rowGap },
})

export default GridGap
