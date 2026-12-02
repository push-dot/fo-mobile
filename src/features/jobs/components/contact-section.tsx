import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { ContactSectionProps } from '../types'

const ContactSection = ({ label, children }: ContactSectionProps) => (
  <View style={styles.section}>
    <Text v="c1" weight="700" color="t3">
      {label}
    </Text>
    {children}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  section: { gap: theme.spacing[2] },
}))

export default ContactSection
