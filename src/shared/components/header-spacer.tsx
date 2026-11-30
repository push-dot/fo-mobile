import { useHeaderHeight } from 'expo-router/react-navigation'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

const HeaderSpacer = () => {
  const header = useHeaderHeight()
  return <View style={styles.space(Platform.OS === 'ios' ? header : 0)} />
}

const styles = StyleSheet.create(() => ({
  space: (height: number) => ({ height }),
}))

export default HeaderSpacer
