import { Redirect, router } from 'expo-router'
import { Alert, Platform, Pressable, ScrollView, View } from 'react-native'
import { monthDay } from '@push/shared'
import { Avatar, clock, counterpart, Logo, OFFER_AVATAR, OFFER_DECLINE, OFFER_DETAIL_COPY, OFFER_FAILED, offerDeclineBody, offerMessagesPath, offerOpensThread, offerPendingReply, offerReplyPath, OfferPostingCard, offerBadge, personLine, RETRY_LABEL, useOffer, useOfferDecision, useOfferMenu, useViewerBox } from '@/features/my'
import { useOpenPostingBot } from '@/features/bots'
import { CtaBar, Badge, Button, Chip, Icon, Skeleton, StatusNote, Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { profilePath } from '@/shared/navigation/routes'
import type { OfferDetailScreenProps } from './types'
import { OFFER_DETAIL_SCREEN_LAYOUT, ACTION_ICON } from './constants'
import { LOCALE } from '@/shared/i18n'

const OfferDetailScreen = ({ id, box: hint = 'received' }: OfferDetailScreenProps) => {
  const openPostingBot = useOpenPostingBot()
  const { data: o, isLoading, isError, refetch } = useOffer(id)
  const box = useViewerBox(o, hint)
  const { decline } = useOfferDecision(id, '', () => undefined)
  const menu = useOfferMenu(o, box)

  if (isLoading || !o) {
    return (
      <View style={styles.root}>
        <NativeTopBar onBack={() => router.back()} />
        {isLoading ? (
          <View style={styles.loading}>
            <HeaderSpacer />
            <Skeleton width="60%" height={OFFER_DETAIL_SCREEN_LAYOUT.skeletonHeight} />
            <Skeleton width="100%" height={OFFER_DETAIL_SCREEN_LAYOUT.skeletonHeight2} />
          </View>
        ) : isError ? (
          <StatusNote
            lines={[OFFER_FAILED]}
            action={{ label: RETRY_LABEL, onPress: () => void refetch() }}
            anchored
          />
        ) : null}
      </View>
    )
  }

  if (offerOpensThread(o)) return <Redirect href={offerMessagesPath(o.id, box)} />

  const who = counterpart(o, box)
  const badge = offerBadge(o, box)
  const pending = offerPendingReply(o, box)
  const p = o.posting

  return (
    <View style={styles.root}>
      <NativeTopBar
        onBack={() => router.back()}
        actions={menu ? [{ icon: ACTION_ICON.more, label: OFFER_DETAIL_COPY.more, menu }] : undefined}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.head}>
          {who.kind === 'COMPANY' ? (
            <Logo name={who.companyName ?? who.displayName} size={OFFER_AVATAR} mono />
          ) : (
            <Avatar name={who.displayName} url={who.avatarUrl} size={OFFER_AVATAR} />
          )}
          <View style={styles.headText}>
            <View style={styles.nameRow}>
              <Text v="h3" accessibilityRole="header" numberOfLines={1} style={styles.name}>
                {who.displayName}
              </Text>
              <Badge label={badge.label} solid={badge.solid} />
            </View>
            {personLine(who) ? (
              <Text v="c1" color="t3">
                {personLine(who)}
              </Text>
            ) : null}
          </View>
        </View>
        <View style={styles.profileChip}>
          <Chip label={OFFER_DETAIL_COPY.hubProfile} icon="user" trail="chev" onPress={() => router.push(profilePath(who.id))} />
        </View>
        <View style={styles.message}>
          <Text v="b1" style={styles.messageText}>
            {o.message}
          </Text>
        </View>
        <Text v="c1" color="t3" style={styles.meta}>
          {monthDay(o.createdAt, LOCALE)} {clock(o.createdAt)} · {box === 'received' ? OFFER_DETAIL_COPY.received : OFFER_DETAIL_COPY.sent}
        </Text>

        {p ? <OfferPostingCard posting={p} /> : null}

        {pending && p ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => openPostingBot(p.id)}
            style={styles.bot}
          >
            <Text v="b2" weight="700" style={styles.flex}>
              {OFFER_DETAIL_COPY.sendToBot}
            </Text>
            <Icon name="chev" size={OFFER_DETAIL_SCREEN_LAYOUT.chevIconSize} color="t3" />
          </Pressable>
        ) : null}
      </ScrollView>

      {pending ? (
        <CtaBar>
          <Button
            label={OFFER_DECLINE}
            variant="secondary"
            disabled={decline.isPending}
            style={styles.decline}
            onPress={() =>
              Alert.alert(OFFER_DETAIL_COPY.declineTitle, offerDeclineBody(o.sender.displayName), [
                { text: OFFER_DETAIL_COPY.cancel, style: 'cancel' },
                { text: OFFER_DECLINE, style: 'destructive', onPress: () => decline.mutate() },
              ])
            }
          />
          <Button label={OFFER_DETAIL_COPY.acceptReply} onPress={() => router.push(offerReplyPath(o.id))} style={styles.flex} />
        </CtaBar>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  loading: { gap: theme.spacing[4], padding: theme.spacing[5] },
  content: { gap: theme.spacing[5], paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[5], paddingBottom: OFFER_DETAIL_SCREEN_LAYOUT.contentPaddingBottom },
  head: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4] },
  headText: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  name: { flexShrink: 1 },
  profileChip: { alignSelf: 'flex-start' },
  message: { borderRadius: theme.radius.card, backgroundColor: theme.colors.bg2, paddingVertical: theme.spacing[4], paddingHorizontal: theme.spacing[5] },
  messageText: { lineHeight: OFFER_DETAIL_SCREEN_LAYOUT.messageTextLineHeight },
  meta: { marginTop: -theme.spacing[2] },
  bot: {
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[5],
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.bg2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  flex: { flex: 1 },
  decline: { paddingHorizontal: Platform.OS === 'ios' ? theme.spacing[1] : 0 },
}))

export default OfferDetailScreen
