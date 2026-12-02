import { router } from 'expo-router'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { useShareFile } from '@/features/chat'
import { usePosting } from '@/features/jobs'
import {
  Avatar,
  jobTenureLine,
  ListSkeleton,
  LOAD_FAILED,
  PROFILE_ACTIONS_TOP,
  PROFILE_NAME_TOP,
  PUSH_DOC_AVATAR,
  PUSH_DOC_COPY,
  PushDocCareer,
  PushDocSection,
  RETRY_LABEL,
  SET_BASE_COPY,
  useMyProfile,
  pushDocApplied,
  usePushDoc,
} from '@/features/my'
import { CtaBar, Badge, Button, StatusNote, Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { spacing } from '@/theme'
import { botPickPath, ROUTES } from '@/shared/navigation/routes'
import type { PushDocScreenProps } from './types'
import { PUSH_DOC_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const PushDocScreen = ({ id, jobId }: PushDocScreenProps) => {
  const { doc, item, application, menu, making, based, basing, confirmBase, edit, editable, lines, profile, intro } = usePushDoc(id, jobId)
  const me = useMyProfile().data
  const share = useShareFile()
  const posting = usePosting(application?.jobId ?? '')
  const applied = pushDocApplied(application, posting.data)
  const jobLine = me ? jobTenureLine(me) : ''

  return (
    <View style={styles.screen}>
      <NativeTopBar
        title={application ? undefined : PUSH_DOC_COPY.title}
        onBack={() => router.back()}
        actions={[
          { icon: ACTION_ICON.share, label: PUSH_DOC_COPY.share, onPress: () => share.mutate({ documentId: id }) },
          ...(application ? [{ icon: ACTION_ICON.more, label: PUSH_DOC_COPY.more, menu }] : []),
        ]}
      />
      {doc.isError && !item ? (
        <StatusNote
          lines={[LOAD_FAILED]}
          action={{ label: RETRY_LABEL, onPress: () => void doc.refetch() }}
          anchored
        />
      ) : doc.isLoading || !item || !lines ? (
        <>
          <HeaderSpacer />
          <ListSkeleton />
        </>
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[styles.content, !!application && styles.contentWithCta]}>
          <View style={[styles.hero, !!application && styles.heroWithApplication]}>
            <Avatar name={me?.displayName ?? ''} url={me?.avatarUrl ?? null} size={PUSH_DOC_AVATAR} />
            <Text v="h1" style={styles.name}>
              {me?.displayName}
            </Text>
            {profile.headline || me?.headline ? (
              <Text v="b2" color="t2" style={styles.headline}>
                {profile.headline || me?.headline}
              </Text>
            ) : null}
            <View style={styles.badges}>
              {jobLine ? <Badge label={jobLine} /> : null}
              {application ? null : <Badge label={PUSH_DOC_COPY.hubBadge} />}
            </View>
            {application ? (
              <View style={styles.actions}>
                <Button label={PUSH_DOC_COPY.editBasic} variant="secondary" size="sm" paddingX={spacing[4]} onPress={() => edit('basic')} />
                <Button label={PUSH_DOC_COPY.export} variant="secondary" size="sm" paddingX={spacing[4]} pending={share.isPending} onPress={() => share.mutate({ documentId: id })} />
              </View>
            ) : null}
            {application || based ? null : (
              <Button
                label={SET_BASE_COPY.action}
                size="sm"
                paddingX={PUSH_DOC_SCREEN_LAYOUT.buttonPaddingX}
                disabled={basing}
                onPress={confirmBase}
                style={styles.setBase}
              />
            )}
          </View>

          {making ? (
            <View style={styles.making}>
              <ActivityIndicator />
              <Text v="b2" color="t3">
                {PUSH_DOC_COPY.making}
              </Text>
            </View>
          ) : null}

          {intro && !making ? (
            <PushDocSection title={PUSH_DOC_COPY.intro} onEdit={editable('intro')}>
              <Text v="b2" color="t2">
                {intro}
              </Text>
            </PushDocSection>
          ) : null}

          {profile.careers.length ? (
            <PushDocSection title={PUSH_DOC_COPY.career} onEdit={editable('career')} gap={spacing[3]}>
              {profile.careers.map((cr, i) => (
                <PushDocCareer key={`${cr.company}-${i}`} cr={cr} last={i === profile.careers.length - 1} />
              ))}
            </PushDocSection>
          ) : null}

          {profile.skills.length ? (
            <PushDocSection title={PUSH_DOC_COPY.skills} onEdit={editable('skills')} gap={spacing[3]}>
              <View style={styles.skills}>
                {profile.skills.map((s) => (
                  <Badge key={s} label={s} />
                ))}
              </View>
            </PushDocSection>
          ) : null}
        </ScrollView>
      )}
      {application ? (
        <CtaBar>
          <Button
            label={PUSH_DOC_COPY.sendToBot}
            variant="secondary"
            onPress={() => router.push(botPickPath({ kind: 'document', id }))}
          />
          <Button
            label={applied ? PUSH_DOC_COPY.applied : PUSH_DOC_COPY.apply}
            pending={applied}
            onPress={() => router.push({ pathname: ROUTES.apply, params: { postingId: application.jobId } })}
            style={styles.flex}
          />
        </CtaBar>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingBottom: theme.spacing[6], gap: theme.spacing[6] },
  contentWithCta: { paddingBottom: PUSH_DOC_SCREEN_LAYOUT.contentWithCtaPaddingBottom },
  hero: { alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[1] },
  heroWithApplication: { paddingTop: 0 },
  name: { marginTop: PROFILE_NAME_TOP },
  headline: { textAlign: 'center' },
  badges: { flexDirection: 'row', gap: theme.spacing[2], marginTop: theme.spacing[1] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginTop: PROFILE_ACTIONS_TOP },
  setBase: { marginTop: PROFILE_ACTIONS_TOP },
  making: { alignItems: 'center', gap: theme.spacing[2], paddingTop: theme.spacing[5] },
  skills: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  flex: { flex: 1 },
}))

export default PushDocScreen
