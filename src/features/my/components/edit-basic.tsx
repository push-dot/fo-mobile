import { useState } from 'react'
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { CareerStatus, JobCategory } from '@push/api-client'
import { Icon, SegmentedControl, Switch, Text, TextField } from '@/shared/components'
import { useColors } from '@/theme'
import { CAREER_STATUSES_SHORT, EDIT_AVATAR_SIZE, EDIT_BASIC_COPY, EDIT_PROFILE_TITLES, HEADLINE_MAX, JOB_CATEGORIES, NAME_MAX, EDIT_BASIC_LAYOUT } from '../constants'
import { useAvatarPhoto, useOpenCompanyVerify, useSaveProfile } from '../hooks'
import { tenureIndex, tenureOptions } from '../utils'
import Avatar from './avatar'
import CompanyVerifyRow from './company-verify-row'
import FieldLabel from './field-label'
import SelectField from './select-field'
import SheetHeader from './sheet-header'
import type { EditBasicProps } from '../types'

const YEARS = tenureOptions()

const EditBasic = ({ p }: EditBasicProps) => {
  const c = useColors()
  const save = useSaveProfile()
  const openCompany = useOpenCompanyVerify()
  const avatar = useAvatarPhoto()
  const [name, setName] = useState(p.displayName)
  const [headline, setHeadline] = useState(p.headline)
  const [job, setJob] = useState<JobCategory | null>(p.jobCategory)
  const [years, setYears] = useState(p.tenureYears)
  const [status, setStatus] = useState<CareerStatus | null>(p.careerStatus)
  const [offers, setOffers] = useState(p.openToOffers)
  const { photo, uploading } = avatar
  return (
    <>
      <SheetHeader
        title={EDIT_PROFILE_TITLES.basic}
        saving={save.isPending}
        canSave={!!name.trim() && !uploading}
        onSave={() =>
          save.mutate({
            displayName: name.trim(),
            headline: headline.trim(),
            jobCategory: job,
            tenureYears: years,
            careerStatus: status,
            openToOffers: offers,
            ...(photo?.key ? { avatarKey: photo.key } : {}),
          })
        }
      />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <View style={styles.photoRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={EDIT_BASIC_COPY.photo}
            accessibilityState={{ busy: uploading }}
            disabled={uploading}
            onPress={() => void avatar.pick()}
          >
            <Avatar name={name || p.displayName} url={photo?.uri ?? p.avatarUrl} size={EDIT_AVATAR_SIZE} />
            <View style={styles.photoBadge}>
              {uploading ? <ActivityIndicator size="small" color={c.bg} /> : <Icon name="edit" size={EDIT_BASIC_LAYOUT.editIconSize} color={c.bg} />}
            </View>
          </Pressable>
          <Text v="c1" color="t3">
            {EDIT_BASIC_COPY.photoNote}
          </Text>
        </View>
        <View style={styles.field}>
          <FieldLabel>{EDIT_BASIC_COPY.name}</FieldLabel>
          <TextField accessibilityLabel={EDIT_BASIC_COPY.name} value={name} onChangeText={setName} maxLength={NAME_MAX} />
        </View>
        <View style={styles.field}>
          <FieldLabel>{EDIT_BASIC_COPY.headline}</FieldLabel>
          <View>
            <TextField
              accessibilityLabel={EDIT_BASIC_COPY.headline}
              value={headline}
              onChangeText={setHeadline}
              maxLength={HEADLINE_MAX}
              style={styles.headlineInput}
            />
            <View pointerEvents="none" style={styles.counter}>
              <Text v="c2" color="t3">
                {headline.length}/{HEADLINE_MAX}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.selectRow}>
          <SelectField
            label={EDIT_BASIC_COPY.job}
            value={JOB_CATEGORIES.find((j) => j.key === job)?.label ?? ''}
            actions={JOB_CATEGORIES.map((j) => ({ key: j.key, label: j.label, selected: j.key === job, onPress: () => setJob(j.key) }))}
          />
          <SelectField
            label={EDIT_BASIC_COPY.years}
            value={years == null ? '' : YEARS[tenureIndex(years)]!.label}
            actions={YEARS.map((y) => ({
              key: String(y.key),
              label: y.label,
              selected: y.key === tenureIndex(years),
              onPress: () => setYears(y.key),
            }))}
          />
        </View>
        <View style={styles.field}>
          <FieldLabel>{EDIT_BASIC_COPY.status}</FieldLabel>
          <SegmentedControl items={CAREER_STATUSES_SHORT} value={status} onChange={setStatus} />
        </View>
        <View style={styles.offerRow}>
          <View style={styles.flex}>
            <Text v="b1">{EDIT_BASIC_COPY.offers}</Text>
            <Text v="c1" color="t3">
              {EDIT_BASIC_COPY.offersSub}
            </Text>
          </View>
          <Switch label={EDIT_BASIC_COPY.offers} value={offers} onValueChange={setOffers} />
        </View>
        <CompanyVerifyRow style={styles.companyRow} onPress={openCompany} />
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  form: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[6], gap: theme.spacing[4] },
  photoRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4] },
  photoBadge: {
    position: 'absolute',
    right: EDIT_BASIC_LAYOUT.photoBadgeRight,
    bottom: EDIT_BASIC_LAYOUT.photoBadgeBottom,
    width: EDIT_BASIC_LAYOUT.photoBadgeWidth,
    height: EDIT_BASIC_LAYOUT.photoBadgeHeight,
    borderRadius: EDIT_BASIC_LAYOUT.photoBadgeBorderRadius,
    backgroundColor: theme.colors.t1,
    borderWidth: EDIT_BASIC_LAYOUT.photoBadgeBorderWidth,
    borderColor: theme.colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: { gap: theme.spacing[2] },
  headlineInput: { paddingRight: EDIT_BASIC_LAYOUT.headlineInputPaddingRight },
  counter: { position: 'absolute', right: theme.spacing[4], top: 0, bottom: 0, justifyContent: 'center' },
  selectRow: { flexDirection: 'row', gap: theme.spacing[3] },
  companyRow: { marginHorizontal: 0 },
  offerRow: {
    minHeight: EDIT_BASIC_LAYOUT.offerRowMinHeight,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.fill,
    paddingHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
}))

export default EditBasic
