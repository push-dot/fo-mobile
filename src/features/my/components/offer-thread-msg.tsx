import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { ThreadItemProps } from '../types'
import OfferPostedBubble from './offer-posted-bubble'
import ThreadBubble from './thread-bubble'
import ThreadDayLabel from './thread-day-label'

const OfferThreadMsg = ({ item, offer, meId }: ThreadItemProps<'msg'>) => (
  <View style={styles.stack}>
    <ThreadDayLabel day={item.m.day} />
    {item.first ? <OfferPostedBubble offer={offer} meId={meId} /> : null}
    <ThreadBubble body={item.m.body} at={item.m.createdAt} mine={item.m.senderId === meId} />
  </View>
)

const styles = StyleSheet.create((theme) => ({
  stack: { gap: theme.spacing[4] },
}))

export default OfferThreadMsg
