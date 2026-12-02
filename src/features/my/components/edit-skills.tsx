import { Pressable, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Chip, Highlight, Icon, Text, TextField } from '@/shared/components'
import { fontFor } from '@/theme'
import { EDIT_PROFILE_TITLES, SKILL_ORDER_HINT, SKILLS_COPY, EDIT_SKILLS_LAYOUT } from '../constants'
import { useSaveProfile, useSkillsEditor } from '../hooks'
import { mySkillsLabel, skillAddLabel } from '../utils'
import SheetHeader from './sheet-header'
import type { EditSkillsProps } from '../types'

const EditSkills = ({ p }: EditSkillsProps) => {
  const save = useSaveProfile()
  const { skills, q, setQ, hits, add, remove, moveEarlier } = useSkillsEditor(p.skills)
  return (
    <>
      <SheetHeader title={EDIT_PROFILE_TITLES.skills} saving={save.isPending} onSave={() => save.mutate({ skills })} />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <TextField
          icon="search"
          accessibilityLabel={SKILLS_COPY.search}
          placeholder={SKILLS_COPY.search}
          value={q}
          onChangeText={setQ}
          style={q ? styles.search : undefined}
          onSubmitEditing={() => add(hits[0]?.item ?? q)}
          returnKeyType="done"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {hits.length ? (
          <View style={styles.hits}>
            {hits.map(({ item }, n) => (
              <Pressable key={item} accessibilityRole="button" accessibilityLabel={skillAddLabel(item)} onPress={() => add(item)} style={styles.hit}>
                <Icon name="plus" size={EDIT_SKILLS_LAYOUT.plusIconSize} />
                <Text v="b1" weight={n === 0 ? '700' : undefined}>
                  <Highlight text={item} q={q.trim()} weight={n === 0 ? '700' : '400'} />
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}
        <Text v="b2" weight="700" style={styles.skillsTitle}>
          {mySkillsLabel(skills.length)}
        </Text>
        <View style={styles.chips}>
          {skills.map((s, i) => (
            <Chip key={s} label={s} on trail="remove" onPress={() => remove(s)} onLongPress={() => moveEarlier(i)} />
          ))}
        </View>
        <Text v="c1" color="t3">
          {SKILL_ORDER_HINT}
        </Text>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  search: fontFor('600'),
  form: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[6], gap: theme.spacing[4] },
  hits: {
    marginTop: EDIT_SKILLS_LAYOUT.hitsMarginTop,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.bg2,
    paddingVertical: theme.spacing[1],
    paddingHorizontal: theme.spacing[2],
  },
  hit: { flexDirection: 'row', alignItems: 'center', gap: EDIT_SKILLS_LAYOUT.hitGap, height: EDIT_SKILLS_LAYOUT.hitHeight, paddingHorizontal: EDIT_SKILLS_LAYOUT.hitPaddingHorizontal, borderRadius: theme.radius.sm },
  skillsTitle: { marginTop: EDIT_SKILLS_LAYOUT.skillsTitleMarginTop },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
}))

export default EditSkills
