import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { CONTACT_DONE, CONTACT_FIELD_HEIGHT } from '../constants'
import type { ContactDoneProps } from '../types'

const ContactDone = ({ value }: ContactDoneProps) => (
  <View style={styles.box}>
    <Text v="b1" weight="700">
      {value}
    </Text>
    <Text v="b2" weight="700" color="ac">
      {CONTACT_DONE}
    </Text>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  box: {
    minHeight: CONTACT_FIELD_HEIGHT,
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
}))

export default ContactDone
