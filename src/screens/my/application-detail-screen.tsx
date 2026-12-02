import { router } from 'expo-router'
import { Pressable, ScrollView, View } from 'react-native'
import { useOpenPostingBot } from '@/features/bots'
import { postingShareMessage, useToggleBookmark } from '@/features/jobs'
import { APPLICATION_COPY, APPLICATION_LOAD_FAILED, APPLICATION_LOGO, appliedDocumentId, descriptionLines, postingBadges, postingConditions, SOURCE_LINK_ICON, sourceLinkLabel, AppliedFitCard, appliedFit, INTERVIEW_PREP, ListSkeleton, Empty, emptyCta, Logo, RETRY_LABEL, PostingSection, postingTitleLines, StageTracker, useApplication, useDocuments, useMyApplication, usePostingDetail } from '@/features/my'
import { CtaBar, Badge, Button, Icon, Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { openBrowser, shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { StyleSheet } from 'react-native-unistyles'
import { botChatPath, pushDocPath } from '@/shared/navigation/routes'
import type { ApplicationDetailScreenProps } from './types'
import { APPLICATION_DETAIL_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const ApplicationDetailScreen = ({ id }: ApplicationDetailScreenProps) => {
  const openPostingBot = useOpenPostingBot()
  const { data: item, isLoading } = useMyApplication(id)
  const detailQuery = useApplication(id)
  const { data: detail, isLoading: detailLoading } = detailQuery
  const { data: p } = usePostingDetail(item?.jobId)
  const docs = useDocuments()
  const toggleBookmark = useToggleBookmark()
  const docId = appliedDocumentId(docs.data?.data, id, detail?.fit?.documentId)
  const fit = appliedFit(item?.fitScore, detail?.fit)

  return (
    <View style={styles.screen}>
      <NativeTopBar
        onBack={() => router.back()}
        actions={[
          { icon: ACTION_ICON.bookmark, label: p?.bookmarked ? APPLICATION_COPY.unbookmark : APPLICATION_COPY.bookmark, active: p?.bookmarked, disabled: !p, onPress: () => p && toggleBookmark(p) },
          { icon: ACTION_ICON.share, label: APPLICATION_COPY.share, disabled: !p, onPress: () => p && void shareMessage({ message: postingShareMessage(WEB_BASE_URL, p.id, p) }) },
        ]}
      />
      {isLoading || detailLoading ? (
        <>
          <HeaderSpacer />
          <ListSkeleton />
        </>
      ) : detailQuery.isError && !detail ? (
        <Empty
          text={APPLICATION_LOAD_FAILED}
          action={RETRY_LABEL}
          onAction={() => void detailQuery.refetch()}
        />
      ) : !item ? (
        <Empty text={emptyCta('applications').title} />
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <View style={styles.companyRow}>
              <Logo name={item.company} size={APPLICATION_LOGO} />
              <Text v="b2" weight="700">
                {item.company}
              </Text>
            </View>
            <Text v="h1" accessibilityRole="header">
              {postingTitleLines(item.title).join('\n')}
            </Text>
            {p ? (
              <View style={styles.badges}>
                {postingBadges(p).map((label) => (
                  <Badge key={label} label={label} />
                ))}
              </View>
            ) : null}
          </View>
          <StageTracker a={detail ?? item} />
          {fit ? <AppliedFitCard fit={fit} onPress={() => openPostingBot(item.jobId)} /> : null}
          {p ? (
            <>
              <PostingSection title={APPLICATION_COPY.duties} items={descriptionLines(p.description)} />
              <PostingSection title={APPLICATION_COPY.requirements} items={p.requirements} />
              <PostingSection title={APPLICATION_COPY.preferred} items={p.preferred ?? []} />
              <PostingSection title={APPLICATION_COPY.conditions} items={postingConditions(p)} />
              {p.sourceUrl ? (
                <Pressable
                  accessibilityRole="link"
                  onPress={() => p.sourceUrl && void openBrowser(p.sourceUrl)}
                  style={styles.sourceLink}
                >
                  <Icon name="ext" size={SOURCE_LINK_ICON} color="t3" />
                  <Text v="c1" weight="600" color="t3">
                    {sourceLinkLabel(item.company)}
                  </Text>
                  <Icon name="chev" size={SOURCE_LINK_ICON} color="t3" />
                </Pressable>
              ) : null}
            </>
          ) : null}
        </ScrollView>
      )}
      {item ? (
        <CtaBar>
          <Button
            label={APPLICATION_COPY.appliedDoc}
            variant="secondary"
            disabled={!docId}
            onPress={() => docId && router.push(pushDocPath(docId))}
          />
          <Button
            label={INTERVIEW_PREP}
            onPress={() => router.push(botChatPath('push'))}
            style={styles.primaryCta}
          />
        </CtaBar>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: {
    paddingTop: theme.spacing[1],
    paddingHorizontal: theme.spacing[5],
    paddingBottom: APPLICATION_DETAIL_SCREEN_LAYOUT.contentPaddingBottom,
    gap: theme.spacing[6],
  },
  header: { gap: theme.spacing[3] },
  companyRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  sourceLink: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  primaryCta: { flex: 1 },
}))

export default ApplicationDetailScreen
