import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { LegalBodyProps } from '../types'

const LegalBody = ({ children, flex }: LegalBodyProps) => (
  <Text v="b2" color="t2" style={[styles.line, flex ? styles.flex : null]}>
    {children}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  line: { lineHeight: theme.type.b1.lineHeight },
  flex: { flex: 1 },
}))

export default LegalBody
