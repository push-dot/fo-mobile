import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge, Text, WordClampText } from '@/shared/components'
import { timeAgo } from '@/shared/utils'
import { OFFER_ARCHIVED_BADGE, OFFER_ROW_COPY, OFFER_ROW_LAYOUT } from '../constants'
import type { OfferRowProps } from '../types'
import { counterpart, offerBadge, offerRowPath, personLine } from '../utils'
import Avatar from './avatar'
import Logo from './logo'
import Row from './row'

const OfferRow = ({ o, box, archived }: OfferRowProps) => {
  const who = counterpart(o, box)
  const unread = !archived && box === 'received' && !o.readAt
  const badge = archived ? { label: OFFER_ARCHIVED_BADGE, solid: false } : offerBadge(o, box)
  return (
    <Row
      top
      label={`${who.displayName}, ${badge.label}${unread ? `, ${OFFER_ROW_COPY.unread}` : ''}`}
      onPress={() => router.push(offerRowPath(o, box))}
    >
      {who.kind === 'COMPANY' ? (
        <Logo name={who.companyName ?? who.displayName} mono />
      ) : (
        <Avatar name={who.displayName} url={who.avatarUrl} />
      )}
      <View style={styles.body}>
        <View style={styles.head}>
          <Text v="b1" weight="700" numberOfLines={1} style={styles.name}>
            {who.displayName}
          </Text>
          <Badge label={badge.label} solid={badge.solid} />
          <Text v="c2" color="t3" style={styles.time}>
            {timeAgo(o.createdAt, new Date())}
          </Text>
        </View>
        {personLine(who) ? (
          <Text v="c1" color="t3" numberOfLines={1}>
            {personLine(who)}
          </Text>
        ) : null}
        <WordClampText ellipsis="line" v="b2" weight={unread ? '600' : '400'} color={unread ? 't1' : 't2'} lines={OFFER_ROW_LAYOUT.wordClampTextLines}>
          {o.message}
        </WordClampText>
      </View>
      {unread ? (
        <View style={styles.dot} />
      ) : null}
    </Row>
  )
}

const styles = StyleSheet.create((theme) => ({
  body: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  name: { flexShrink: 1 },
  time: { marginLeft: 'auto' },
  dot: { width: OFFER_ROW_LAYOUT.dotWidth, height: OFFER_ROW_LAYOUT.dotHeight, borderRadius: theme.radius.pill, backgroundColor: theme.colors.ac },
}))

export default OfferRow
