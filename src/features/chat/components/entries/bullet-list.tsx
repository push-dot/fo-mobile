import { useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BULLET, BULLET_LEAD, BULLET_LIST_LAYOUT } from '../../constants'
import { botTextMax } from '../../utils/bubble'
import Rich from './rich'
import type { BulletListProps } from '../../types'

const BulletList = ({ items, markId, hitsBefore }: BulletListProps) => {
  const textMax = botTextMax(useWindowDimensions().width, BULLET_LEAD)
  return (
    <View style={styles.bullets}>
      {items.map((line, i) => (
        <View key={i} style={styles.bulletRow}>
          <View style={styles.bulletDot} />
          <Rich v="b1" text={line} markId={markId} hitsBefore={hitsBefore?.[i]} style={styles.item(textMax)} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  bullets: { gap: BULLET_LIST_LAYOUT.bulletsGap },
  bulletRow: { flexDirection: 'row', gap: BULLET.gap, paddingLeft: BULLET.indent },
  bulletDot: { width: BULLET.dot, height: BULLET.dot, borderRadius: BULLET.dot / 2, marginTop: BULLET_LIST_LAYOUT.bulletDotMarginTop, backgroundColor: theme.colors.t1 },
  item: (maxWidth: number) => ({ flexShrink: 1, maxWidth }),
}))

export default BulletList
