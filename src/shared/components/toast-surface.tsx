import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { iosMaterial } from '@/theme'
import type { ToastSurfaceProps } from './types'

const ios = Platform.OS === 'ios'

const ToastSurface = ({ radius, shadow, children }: ToastSurfaceProps) => (
  <View pointerEvents="box-none" style={styles.surface(radius, shadow)}>
    {children}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  surface: (borderRadius: number, boxShadow: string) => ({ borderRadius, backgroundColor: ios ? iosMaterial[theme.mode] : theme.colors.t1, boxShadow }),
}))

export default ToastSurface
