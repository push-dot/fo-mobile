import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button } from '@/shared/components'
import { CAREER_COPY, CAREER_FORM_GAP, EDIT_PROFILE_TITLES } from '../constants'
import { useCareerEditor, useSaveProfile } from '../hooks'
import CareerCard from './career-card'
import SheetHeader from './sheet-header'
import type { EditCareerProps } from '../types'

const EditCareer = ({ p }: EditCareerProps) => {
  const save = useSaveProfile()
  const c = useCareerEditor(p.careers, CAREER_FORM_GAP)
  return (
    <>
      <SheetHeader title={EDIT_PROFILE_TITLES.career} saving={save.isPending} onSave={() => c.save((careers) => save.mutate({ careers }))} />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled" scrollEnabled={c.dragging === null}>
        {c.items.map((it, i) =>
          it.key === c.gone ? null : (
            <CareerCard
              key={it.key}
              item={it}
              expanded={c.open === i}
              valid={!!c.parsed[i]}
              tried={c.tried}
              dragging={c.dragging === i}
              dragY={c.dragY}
              grip={c.grip(i)}
              onLayout={(h) => c.measure(it.key, h)}
              onToggle={() => c.toggle(i)}
              onMove={(dir) => c.move(i, i + dir)}
              onChange={(patch) => c.set(i, patch)}
              onRemove={() => c.askRemove(it)}
            />
          ),
        )}
        <Button label={CAREER_COPY.add} variant="secondary" size="md" onPress={c.add} />
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  form: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[6], gap: CAREER_FORM_GAP },
}))

export default EditCareer
