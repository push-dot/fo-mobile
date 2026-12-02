import { router } from 'expo-router'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import {
  ArchivedOffersRow,
  Empty,
  MY_ROUTES,
  OFFER_EMPTY_ACTION,
  OFFER_ROW_ESTIMATE,
  OFFER_SKELETON,
  OFFERS_COPY,
  offerListTotal,
  offerTabLabel,
  OfferRow,
  useArchivedOffers,
  useOffers,
  type OfferBox,
  type OfferItem,
} from '@/features/my'
import { SegmentedControl, SkeletonRows, Text, NativeTopBar } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { OFFERS_SCREEN_LAYOUT } from './constants'

const OffersScreen = () => {
  const [box, setBox] = useState<OfferBox>('received')
  const received = useOffers('received')
  const sent = useOffers('sent')
  const archived = useArchivedOffers('received').data?.page.total ?? 0
  const q = box === 'received' ? received : sent
  const renderItem = ({ item }: LegendListRenderItemProps<OfferItem>) => <OfferRow o={item} box={box} />

  return (
    <View style={styles.screen}>
      <NativeTopBar title={box === 'received' ? OFFERS_COPY.received : OFFERS_COPY.sent} onBack={() => router.back()} />
      <LegendList
        recycleItems={false}
        data={q.data?.data ?? []}
        keyExtractor={(o) => o.id}
        renderItem={renderItem}
        estimatedItemSize={OFFER_ROW_ESTIMATE}
        extraData={box}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.segment}>
            <SegmentedControl
              items={[
                { key: 'received', label: offerTabLabel(OFFERS_COPY.receivedTab, offerListTotal(received)) },
                { key: 'sent', label: offerTabLabel(OFFERS_COPY.sentTab, offerListTotal(sent)) },
              ]}
              value={box}
              onChange={setBox}
            />
          </View>
        }
        ListEmptyComponent={
          q.isLoading ? (
            <SkeletonRows {...OFFER_SKELETON} />
          ) : q.data ? (
            <Empty
              text={box === 'received' ? OFFERS_COPY.emptyReceived : OFFERS_COPY.emptySent}
              action={box === 'received' ? OFFER_EMPTY_ACTION : undefined}
              onAction={box === 'received' ? () => router.push(MY_ROUTES.editProfileBasic) : undefined}
            />
          ) : null
        }
        ListFooterComponent={
          <>
            {box === 'received' && archived > 0 ? <ArchivedOffersRow count={archived} /> : null}
            {q.data?.data.length ? (
              <Text
                v="c2"
                color="t3"
                style={[styles.footnote, box === 'received' ? styles.footnoteReceived : styles.footnoteSent]}
              >
                {box === 'received' ? OFFERS_COPY.footReceived : OFFERS_COPY.footSent}
              </Text>
            ) : null}
          </>
        }
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  segment: { paddingTop: theme.spacing[1], paddingBottom: theme.spacing[2], paddingHorizontal: theme.spacing[5] },
  list: { flexGrow: 1 },
  footnote: { paddingBottom: theme.spacing[4], lineHeight: OFFERS_SCREEN_LAYOUT.footnoteLineHeight },
  footnoteReceived: { paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5] },
  footnoteSent: { paddingTop: theme.spacing[5], paddingHorizontal: theme.spacing[6] },
}))

export default OffersScreen
