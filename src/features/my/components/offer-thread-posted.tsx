import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { ThreadItemProps } from '../types'
import { offerDay } from '../utils'
import OfferPostedBubble from './offer-posted-bubble'
import ThreadDayLabel from './thread-day-label'

const OfferThreadPosted = ({ offer, meId }: ThreadItemProps<'posted'>) => (
  <View style={styles.stack}>
    <ThreadDayLabel day={offerDay(offer)} />
    <OfferPostedBubble offer={offer} meId={meId} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  stack: { gap: theme.spacing[4] },
}))

export default OfferThreadPosted
