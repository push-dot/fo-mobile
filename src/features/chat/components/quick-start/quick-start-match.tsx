import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Chip, Switch, Text, TextField } from '@/shared/components'
import { QS_COPY } from '../../constants'
import { addedChips } from '../../utils/quick-start-form'
import AddChip from './add-chip'
import type { QuickStartMatchProps } from '../../types'

const QuickStartMatch = ({ chips, setChips, option, setOption }: QuickStartMatchProps) => {
  const [adding, setAdding] = useState<string | null>(null)
  return (
    <>
      <View style={styles.wrap}>
        {chips.map((ch) => (
          <Chip key={ch} label={ch} on trail="remove" onPress={() => setChips((cur) => cur.filter((x) => x !== ch))} />
        ))}
        <AddChip onPress={() => setAdding('')} />
      </View>
      {adding !== null ? (
        <TextField
          placeholder={QS_COPY.chipPlaceholder}
          value={adding}
          onChangeText={setAdding}
          accessibilityLabel={QS_COPY.addChip}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => {
            setChips((cur) => addedChips(cur, adding))
            setAdding(null)
          }}
        />
      ) : null}
      <View style={styles.panel}>
        <Text v="b2" style={styles.flex}>
          {QS_COPY.fitFilter}
        </Text>
        <Switch value={option} onValueChange={setOption} label={QS_COPY.fitFilterLabel} />
      </View>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  panel: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[3], paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2 },
  flex: { flex: 1 },
}))

export default QuickStartMatch
