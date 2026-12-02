import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BUBBLE_GAP } from '../../constants'

const ThreadGap = () => <View style={styles.gap} />

const styles = StyleSheet.create(() => ({
  gap: { height: BUBBLE_GAP },
}))

export default ThreadGap
