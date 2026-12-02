import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

const ThreadGap = () => <View style={styles.gap} />

const styles = StyleSheet.create((theme) => ({ gap: { height: theme.spacing[4] } }))

export default ThreadGap
