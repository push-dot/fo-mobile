import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Switch, Text } from '@/shared/components'
import ChoiceMark from './choice-mark'
import ChoiceRow from './choice-row'
import { LIST_GAP } from './constants'
import type { ChoiceFormProps } from './types'

const ChoiceForm = ({ form, selected, onToggleOption, on, onToggle }: ChoiceFormProps) => (
  <View style={styles.list}>
    {form.options.map((option, i) => (
      <ChoiceRow
        key={option.label}
        last={i === form.options.length - 1 && !form.toggle}
        mark
        accessibilityRole={form.multi ? 'checkbox' : 'radio'}
        accessibilityState={form.multi ? { checked: selected.includes(i) } : { selected: selected.includes(i) }}
        onPress={() => onToggleOption(i)}
      >
        <ChoiceMark checked={selected.includes(i)} multi={!!form.multi} />
        <View style={styles.flex}>
          <Text v="h3" weight="400">
            {option.label}
          </Text>
          {option.sub ? (
            <Text v="c1" color="t3">
              {option.sub}
            </Text>
          ) : null}
        </View>
      </ChoiceRow>
    ))}
    {form.toggle ? (
      <ChoiceRow last>
        <Text v="h3" weight="400" style={styles.flex}>
          {form.toggle.label}
        </Text>
        <Switch value={on} onValueChange={onToggle} label={form.toggle.label} />
      </ChoiceRow>
    ) : null}
  </View>
)

const styles = StyleSheet.create(() => ({
  list: { gap: LIST_GAP },
  flex: { flex: 1 },
}))

export default ChoiceForm
