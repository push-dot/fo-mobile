import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { MY_ROUTES, OFFER_ARCHIVED_ROW, ARCHIVED_OFFERS_ROW_LAYOUT } from '../constants'
import { archivedRowLabel, countLabel } from '../utils'
import Row from './row'
import type { ArchivedOffersRowProps } from '../types'

const ArchivedOffersRow = ({ count }: ArchivedOffersRowProps) => (
  <View style={styles.archived}>
    <Row label={archivedRowLabel(OFFER_ARCHIVED_ROW, count)} onPress={() => router.push(MY_ROUTES.archivedOffers)}>
      <Text v="b1" weight="600" style={styles.archivedLabel}>
        {OFFER_ARCHIVED_ROW}
      </Text>
      <Text v="c1" color="t3">
        {countLabel(count)}
      </Text>
      <Icon name="chev" size={ARCHIVED_OFFERS_ROW_LAYOUT.chevIconSize} color="t3" />
    </Row>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  archived: { marginTop: theme.spacing[1] },
  archivedLabel: { flex: 1 },
}))

export default ArchivedOffersRow
