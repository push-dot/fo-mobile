import { brandColor } from '@push/shared'
import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '../../../theme'
import { Icon, Menu, SettingsGroup, Text } from '@/shared/components'
import { type Account } from '../api/schemas'
import { TONES, useMemories, useMySettings, useUpdateSettings } from '@/features/my'
import { useChatAccount, useMe } from '../api/hooks'
import { ACCOUNT_REFERENCE_NOTE, DEFAULT_DOC, ACCOUNT_REFERENCE_TITLE } from '../constants'
import { accessLabel, accessMenu } from '../utils/access-mode'
import { currentRole, toneLabel, toneMenu, usagePercent } from '../utils/account-menus'
import { MEMORIES_COPY, memoryCount } from '../utils/memories'
import GroupTitle from './group-title'
import Mark from './mark'
import Note from './note'
import PageModal from './page-modal'


const AccountModal = () => {
  const account = useChatAccount(true)
  return (
    <PageModal title="계정" tight>
      <AccountPage account={account.data} onPlan={() => router.push('/account/plan')} onUsage={() => router.push('/account/usage')} onMemories={() => router.push('/account/memories')} />
    </PageModal>
  )
}

const AccountRow = ({ label, value, bold, plain, onPress }: { label: string; value?: string; bold?: boolean; plain?: boolean; onPress?: () => void }) => {
  const body = (
    <View style={styles.row}>
      <Text v="b1" weight={bold ? '700' : undefined} style={styles.label}>
        {label}
      </Text>
      <View style={styles.value}>
        {value ? (
          <Text v="b2" color="t2">
            {value}
          </Text>
        ) : null}
        {plain ? null : <Icon name="chev" size={16} color="t3" />}
      </View>
    </View>
  )
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress}>
      {body}
    </Pressable>
  ) : (
    body
  )
}

const TITLE = { paddingTop: 22, paddingBottom: spacing[2], paddingHorizontal: spacing[6] } as const
const GROUP = { paddingHorizontal: spacing[5], marginTop: 14 } as const

const AccountPage = ({ account, onPlan, onUsage, onMemories }: { account?: Account; onPlan: () => void; onUsage: () => void; onMemories: () => void }) => {
  const me = useMe()
  const settings = useMySettings(true)
  const save = useUpdateSettings()
  const memories = useMemories(true)
  const toBasic = () => router.push('/account/edit-profile/basic')
  const toHub = () => router.push('/account/profile')
  const tone = TONES.find((t) => t.key === settings.data?.defaultTone)
  const usage = usagePercent(account?.credits)

  return (
    <>
      <View style={styles.profile}>
        <Mark text={me.given} color={brandColor(me.name)} size={76} round />
        <Text v="h2" style={styles.name}>
          {me.name}
        </Text>
      </View>
      <View style={GROUP}>
        <SettingsGroup>
          <AccountRow label={account?.plan ?? ' '} bold onPress={onPlan} />
          {usage == null ? null : <AccountRow label={`이번 달 사용량 ${usage}%`} onPress={onUsage} />}
        </SettingsGroup>
      </View>
      <GroupTitle style={TITLE}>{ACCOUNT_REFERENCE_TITLE}</GroupTitle>
      <View style={styles.group}>
        <SettingsGroup>
          <AccountRow label={currentRole(me.profile) || '희망 직무'} onPress={toBasic} />
          <AccountRow label={me.profile?.tenureYears != null ? `${me.profile.tenureYears}년차` : '연차'} onPress={toBasic} />
          <AccountRow label={DEFAULT_DOC} onPress={toHub} />
        </SettingsGroup>
      </View>
      <Note style={styles.note}>{ACCOUNT_REFERENCE_NOTE}</Note>
      <GroupTitle style={TITLE}>대화</GroupTitle>
      <View style={styles.group}>
        <SettingsGroup>
          <Menu stretch accessibilityLabel="말투" actions={toneMenu(tone?.key, (defaultTone) => save.mutate({ defaultTone }))}>
            <View>
              <AccountRow label={toneLabel(tone)} />
            </View>
          </Menu>
          <Menu stretch accessibilityLabel="실행 방식" actions={accessMenu(settings.data?.aiAccessMode, (aiAccessMode) => save.mutate({ aiAccessMode }))}>
            <View>
              <AccountRow label="실행 방식" value={accessLabel(settings.data?.aiAccessMode)} />
            </View>
          </Menu>
          <AccountRow label={MEMORIES_COPY.title} value={memoryCount(memories.data)} onPress={onMemories} />
        </SettingsGroup>
      </View>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  label: { flex: 1 },
  value: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] },
  profile: { alignItems: 'center', gap: theme.spacing[2], paddingTop: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[1] },
  name: { marginTop: 6 },
  group: { paddingHorizontal: theme.spacing[5] },
  note: { paddingTop: theme.spacing[2] },
}))

export default AccountModal
