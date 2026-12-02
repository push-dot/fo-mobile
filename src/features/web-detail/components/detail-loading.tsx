import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { LOADING_LABEL, LoadingIndicator } from '@/shared/components'

const DetailLoading = () => (
  <View accessible accessibilityLabel={LOADING_LABEL} style={styles.cover}>
    <LoadingIndicator />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  cover: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.bg },
}))

export default DetailLoading
