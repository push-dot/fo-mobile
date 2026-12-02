import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { QueueFooterProps } from '../../types'
import { BUBBLE_GAP } from '../../constants'
import Queued from '../entries/queued'

const QueueFooter = ({ queue }: QueueFooterProps) =>
  queue.length ? (
    <View style={styles.queue}>
      {queue.map((item, i) => (
        <Queued key={`${i}-${item.text}`} text={item.text} />
      ))}
    </View>
  ) : null

const styles = StyleSheet.create(() => ({
  queue: { gap: BUBBLE_GAP, paddingTop: BUBBLE_GAP },
}))

export default QueueFooter
