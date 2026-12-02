import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { OFFER_EMPTY_LIFT, OFFER_EMPTY_PAD, OFFER_SCROLL_PAD_BOTTOM, OFFER_THREAD_COPY } from '../constants'
import type { ThreadItemProps } from '../types'

const OfferThreadEmpty = ({ composerH }: ThreadItemProps<'empty'>) => (
  <View style={styles.empty(composerH)}>
    <Text v="b2" color="t3" style={styles.center}>
      {OFFER_THREAD_COPY.empty}
    </Text>
  </View>
)

const styles = StyleSheet.create({
  empty: (composerH: number) => ({ paddingVertical: Math.max(OFFER_EMPTY_LIFT - composerH - OFFER_SCROLL_PAD_BOTTOM, 0) + OFFER_EMPTY_PAD }),
  center: { textAlign: 'center' },
})

export default OfferThreadEmpty
