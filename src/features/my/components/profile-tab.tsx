import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { profileShareMessage } from '@/features/hub'
import { Badge, Button, SkeletonRows, Text } from '@/shared/components'
import { VerifiedBadge } from '@/features/verification'
import { shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { spacing } from '@/theme'
import { ROUTES } from '@/shared/navigation/routes'
import { useMyProfile } from '../api/hooks'
import { PROFILE_COUNT_BOX, MY_ROUTES, PROFILE_ACTIONS_TOP, PROFILE_DETAIL_TOP, PROFILE_LOADING_ROWS, PROFILE_NAME_TOP, PROFILE_TAB_COPY, PROFILE_TAB_LAYOUT } from '../constants'
import { useEditProfileSection } from '../hooks'
import { careerStatusLabel, jobTenureLine, profileCountLabels } from '../utils'
import Avatar from './avatar'
import CareerItem from './career-item'
import ProfileSection from './profile-section'
import type { ProfileTabProps } from '../types'

const ProfileTab = ({ share = true, onExport, exporting }: ProfileTabProps) => {
  const { data: p, isLoading } = useMyProfile()
  const edit = useEditProfileSection()
  if (isLoading || !p) return <SkeletonRows {...PROFILE_LOADING_ROWS} />
  const jobLine = jobTenureLine(p)
  const status = careerStatusLabel(p.careerStatus)
  const counts = profileCountLabels(p)

  return (
    <View style={[styles.tab, !share && styles.tabDetail]}>
      <View style={styles.hero}>
        <Avatar name={p.displayName} url={p.avatarUrl} size={PROFILE_TAB_LAYOUT.avatarSize} />
        <Text v="h1" style={styles.name}>
          {p.displayName}
        </Text>
        {p.headline ? (
          <Text v="b2" color="t2" style={styles.headline}>
            {p.headline}
          </Text>
        ) : null}
        <View style={styles.badgeLines}>
          <View style={styles.badges}>
            {jobLine ? <Badge label={jobLine} /> : null}
            {status ? <Badge label={status} /> : null}
          </View>
          {p.verifiedCompany ? <VerifiedBadge name={p.verifiedCompany.name} /> : null}
        </View>
        <View style={styles.counts}>
          {(
            [
              [counts.following, MY_ROUTES.follows, PROFILE_COUNT_BOX.following],
              [counts.followers, MY_ROUTES.follows, PROFILE_COUNT_BOX.followers],
              [counts.posts, ROUTES.myPosts, PROFILE_COUNT_BOX.posts],
            ] as const
          ).map(([{ count, label }, pathname, box]) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              onPress={() => router.push({ pathname, params: { box } })}
            >
              <Text v="b2" color="t2">
                <Text v="b2" weight="700">
                  {count}
                </Text>{' '}
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.actions}>
          <Button label={PROFILE_TAB_COPY.editBasic} variant="secondary" size="sm" paddingX={spacing[4]} onPress={() => edit('basic')} />
          {onExport ? <Button label={PROFILE_TAB_COPY.export} variant="secondary" size="sm" paddingX={spacing[4]} pending={exporting} onPress={onExport} /> : null}
          {share ? (
            <Button label={PROFILE_TAB_COPY.share} variant="secondary" size="sm" paddingX={spacing[4]} onPress={() => void shareMessage({ message: profileShareMessage(WEB_BASE_URL, p.userId, p) })} />
          ) : null}
        </View>
      </View>

      <ProfileSection title={PROFILE_TAB_COPY.intro} onEdit={() => edit('intro')} gap={spacing[2]}>
        <Text v="b2" color={p.intro ? 't2' : 't3'}>
          {p.intro || PROFILE_TAB_COPY.emptyIntro}
        </Text>
      </ProfileSection>

      <ProfileSection title={PROFILE_TAB_COPY.career} onEdit={() => edit('career')} gap={spacing[3]}>
        {p.careers.length === 0 ? (
          <Text v="b2" color="t3">
            {PROFILE_TAB_COPY.emptyCareer}
          </Text>
        ) : (
          p.careers.map((cr, i) => <CareerItem key={`${cr.company}-${i}`} cr={cr} last={i === p.careers.length - 1} />)
        )}
      </ProfileSection>

      <ProfileSection title={PROFILE_TAB_COPY.skills} onEdit={() => edit('skills')} gap={spacing[3]}>
        {p.skills.length === 0 ? (
          <Text v="b2" color="t3">
            {PROFILE_TAB_COPY.emptySkills}
          </Text>
        ) : (
          <View style={styles.skills}>
            {p.skills.map((s) => (
              <Badge key={s} label={s} />
            ))}
          </View>
        )}
      </ProfileSection>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  tab: { gap: theme.spacing[6], paddingTop: theme.spacing[6], paddingBottom: theme.spacing[6] },
  tabDetail: { paddingTop: PROFILE_DETAIL_TOP },
  hero: { alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: theme.spacing[5] },
  name: { marginTop: PROFILE_NAME_TOP },
  headline: { textAlign: 'center' },
  badgeLines: { alignItems: 'center', gap: theme.spacing[2], marginTop: theme.spacing[1] },
  badges: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: theme.spacing[2] },
  counts: { flexDirection: 'row', gap: theme.spacing[4], marginTop: theme.spacing[2] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginTop: PROFILE_ACTIONS_TOP },
  skills: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
}))

export default ProfileTab
