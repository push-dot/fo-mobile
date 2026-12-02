import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { ALL_FIELD_HEIGHT } from '../../constants'
import type { QuickStartCardsProps } from '../../types'
import { RecentList, TextField } from '@/shared/components'
import OptionCard from './option-card'

const QuickStartCards = ({ qs, items, all, isOn, onPick, custom, setCustom, onSeeAll }: QuickStartCardsProps) => (
  <View style={qs.grid ? styles.wrap : all ? styles.cardsAll : styles.cards}>
    {qs.grid ? (
      items.map((it) => <OptionCard key={it.id} item={it} on={isOn(it.id)} grid onPress={() => onPick(it.id)} />)
    ) : (
      <RecentList
        items={items}
        keyOf={(it) => it.id}
        gap={all ? spacing[2] : spacing[3]}
        moreGap={spacing[3]}
        renderItem={(it) => <OptionCard item={it} flat={all} on={isOn(it.id)} onPress={() => onPick(it.id)} />}
        onSeeAll={onSeeAll}
      />
    )}
    {qs.custom ? <TextField placeholder={qs.custom} accessibilityLabel={qs.custom} value={custom} onChangeText={setCustom} minHeight={all ? ALL_FIELD_HEIGHT : qs.customHeight} /> : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  cards: { gap: theme.spacing[3] },
  cardsAll: { gap: theme.spacing[4] },
}))

export default QuickStartCards
