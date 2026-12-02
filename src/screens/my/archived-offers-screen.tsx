import { router } from 'expo-router'
import { LegendList } from '@legendapp/list/react-native'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  OFFER_ARCHIVED_NOTE,
  ARCHIVED_OFFER_SKELETON,
  OFFER_FAILED,
  OFFER_ROW_ESTIMATE,
  OFFERS_COPY,
  OfferRow,
  RETRY_LABEL,
  useArchivedOffers,
} from '@/features/my'
import { SkeletonRows, StatusNote, Text, NativeTopBar } from '@/shared/components'

const ArchivedOffersScreen = () => {
  const q = useArchivedOffers('received')
  return (
    <View style={styles.screen}>
      <NativeTopBar title={OFFERS_COPY.archivedTitle} onBack={() => router.back()} />
      <LegendList
        recycleItems={false}
        data={q.data?.data ?? []}
        keyExtractor={(o) => o.id}
        renderItem={({ item }) => <OfferRow o={item} box="received" archived />}
        estimatedItemSize={OFFER_ROW_ESTIMATE}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <Text
            v="b2"
            color="t3"
            style={styles.note}
          >
            {OFFER_ARCHIVED_NOTE}
          </Text>
        }
        ListEmptyComponent={
          q.isLoading ? (
            <SkeletonRows {...ARCHIVED_OFFER_SKELETON} />
          ) : q.isError && !q.data ? (
            <StatusNote lines={[OFFER_FAILED]} action={{ label: RETRY_LABEL, onPress: () => void q.refetch() }} anchored />
          ) : null
        }
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  note: { paddingTop: theme.spacing[1], paddingBottom: theme.spacing[3], paddingHorizontal: theme.spacing[6] },
}))

export default ArchivedOffersScreen
