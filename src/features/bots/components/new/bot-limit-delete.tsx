import { ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { DELETE_HINT, LIMIT_DELETE_SECTION_GAP } from '../../constants'
import type { BotLimitDeleteProps } from '../../types'
import BotLimitRow from './bot-limit-row'

const BotLimitDelete = ({ bots, onDelete }: BotLimitDeleteProps) => {
  const insets = useSafeAreaInsets()
  const now = new Date()
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content(insets.bottom)}>
      <Text v="b2" color="t3" style={styles.hint}>
        {DELETE_HINT}
      </Text>
      {bots.map((bot) => (
        <BotLimitRow key={bot.id} bot={bot} now={now} onDelete={onDelete} />
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create((theme) => ({
  scroll: { flex: 1 },
  content: (insetBottom: number) => ({ gap: LIMIT_DELETE_SECTION_GAP, paddingTop: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingBottom: insetBottom + theme.spacing[6] }),
  hint: { paddingTop: theme.spacing[1], paddingBottom: theme.spacing[2] },
}))

export default BotLimitDelete
