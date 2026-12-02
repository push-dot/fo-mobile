import { router } from 'expo-router'
import { useState } from 'react'
import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text, TextField } from '@/shared/components'
import { ROUTES } from '@/shared/navigation/routes'
import { EDIT_INTRO_COPY, EDIT_PROFILE_TITLES, INTRO_MAX, EDIT_INTRO_LAYOUT } from '../constants'
import { useSaveProfile } from '../hooks'
import SheetHeader from './sheet-header'
import type { EditIntroProps } from '../types'

const EditIntro = ({ p }: EditIntroProps) => {
  const save = useSaveProfile()
  const [intro, setIntro] = useState(p.intro)
  return (
    <>
      <SheetHeader title={EDIT_PROFILE_TITLES.intro} saving={save.isPending} onSave={() => save.mutate({ intro: intro.trim() })} />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <TextField
          accessibilityLabel={EDIT_INTRO_COPY.label}
          multiline
          max={INTRO_MAX}
          value={intro}
          onChangeText={setIntro}
          style={styles.introInput}
          placeholder={EDIT_INTRO_COPY.placeholder}
        />
        <Button label={EDIT_INTRO_COPY.polish} variant="secondary" size="md" onPress={() => router.push(ROUTES.pushBot)} />
        <Text v="c1" color="t3">
          {EDIT_INTRO_COPY.note}
        </Text>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  form: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[6], gap: theme.spacing[4] },
  introInput: { minHeight: EDIT_INTRO_LAYOUT.introInputMinHeight, lineHeight: EDIT_INTRO_LAYOUT.introInputLineHeight },
}))

export default EditIntro
