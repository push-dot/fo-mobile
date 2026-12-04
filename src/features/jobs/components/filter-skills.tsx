import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Chip, FilterGroup, Text, TextField } from '@/shared/components'
import { SKILL_COPY, SKILL_SEARCH_PLACEHOLDER } from '../constants'
import { useSkillGroups } from '../hooks'
import type { FilterSkillsProps } from '../types'

const FilterSkills = ({ selected, trending, onToggle }: FilterSkillsProps) => {
  const ios = Platform.OS === 'ios'
  const skills = useSkillGroups(selected, trending)
  return (
    <>
      <View style={ios ? styles.searchIos : undefined}>
        <TextField compact slim={ios} icon="search" placeholder={SKILL_SEARCH_PLACEHOLDER} value={skills.q} onChangeText={skills.setQ} autoCorrect={false} autoCapitalize="none" accessibilityRole="search" returnKeyType="search" />
      </View>
      {skills.searching ? (
        <FilterGroup title={SKILL_COPY.found}>
          {skills.found.length ? (
            skills.found.map((s) => <Chip sheet key={s} label={s} check on={selected.includes(s)} onPress={() => onToggle(s)} />)
          ) : (
            <Text v="b2" color="t3">
              {SKILL_COPY.none}
            </Text>
          )}
        </FilterGroup>
      ) : null}
      {selected.length ? (
        <FilterGroup title={SKILL_COPY.selected}>
          {selected.map((s) => (
            <Chip sheet key={s} label={s} on check onPress={() => onToggle(s)} />
          ))}
        </FilterGroup>
      ) : null}
      {skills.mine.length ? (
        <FilterGroup title={SKILL_COPY.mine}>
          {skills.mine.map((s) => (
            <Chip sheet key={s} label={s} onPress={() => onToggle(s)} />
          ))}
        </FilterGroup>
      ) : null}
      {skills.popular.length ? (
        <FilterGroup title={SKILL_COPY.popular}>
          {skills.popular.map((s) => (
            <Chip sheet key={s} label={s} onPress={() => onToggle(s)} />
          ))}
        </FilterGroup>
      ) : null}
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  searchIos: { marginBottom: theme.spacing[2] },
}))

export default FilterSkills
