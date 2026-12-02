import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Menu, SettingsGroup, Text } from '@/shared/components'
import { Avatar, TONES, useMemories, useMySettings, useUpdateSettings } from '@/features/my'
import { accountPagePath } from '@/shared/navigation/routes'
import { useMe } from '../../hooks'
import { ACCOUNT_AVATAR_SIZE, ACCOUNT_COPY, ACCOUNT_REFERENCE_NOTE, ACCOUNT_REFERENCE_TITLE, DEFAULT_DOC, MEMORIES_COPY, ACCOUNT_PAGE_LAYOUT } from '../../constants'
import { accessLabel, accessMenu } from '../../utils/access-mode'
import { currentRole, toneLabel, toneMenu, usagePercent } from '../../utils/account-menus'
import { tenureText, usageLineText } from '../../utils/copy'
import { memoryCount } from '../../utils/memories'
import GroupTitle from '../group-title'
import Note from '../note'
import AccountRow from './account-row'
import type { AccountPageProps } from '../../types'

const toBasic = () => router.push(accountPagePath('basic'))
const toHub = () => router.push(accountPagePath('hub'))

const AccountPage = ({ account, onPlan, onUsage, onMemories }: AccountPageProps) => {
  const me = useMe()
  const settings = useMySettings(true)
  const save = useUpdateSettings()
  const memories = useMemories(true)
  const tone = TONES.find((t) => t.key === settings.data?.defaultTone)
  const usage = usagePercent(account?.credits)

  return (
    <>
      <View style={styles.profile}>
        <Avatar name={me.name} url={me.avatarUrl} size={ACCOUNT_AVATAR_SIZE} />
        <Text v="h2" style={styles.name}>
          {me.name}
        </Text>
      </View>
      <View style={styles.firstGroup}>
        <SettingsGroup>
          <AccountRow label={account?.plan ?? ' '} bold onPress={onPlan} />
          {usage == null ? null : <AccountRow label={usageLineText(usage)} onPress={onUsage} />}
        </SettingsGroup>
      </View>
      <GroupTitle>{ACCOUNT_REFERENCE_TITLE}</GroupTitle>
      <View style={styles.group}>
        <SettingsGroup>
          <AccountRow label={currentRole(me.profile) || ACCOUNT_COPY.role} onPress={toBasic} />
          <AccountRow label={tenureText(me.profile?.tenureYears)} onPress={toBasic} />
          <AccountRow label={DEFAULT_DOC} onPress={toHub} />
        </SettingsGroup>
      </View>
      <Note>{ACCOUNT_REFERENCE_NOTE}</Note>
      <GroupTitle>{ACCOUNT_COPY.talk}</GroupTitle>
      <View style={styles.group}>
        <SettingsGroup>
          <Menu stretch accessibilityLabel={ACCOUNT_COPY.tone} actions={toneMenu(tone?.key, (defaultTone) => save.mutate({ defaultTone }))}>
            <View>
              <AccountRow label={toneLabel(tone)} />
            </View>
          </Menu>
          <Menu stretch accessibilityLabel={ACCOUNT_COPY.access} actions={accessMenu(settings.data?.aiAccessMode, (aiAccessMode) => save.mutate({ aiAccessMode }))}>
            <View>
              <AccountRow label={ACCOUNT_COPY.access} value={accessLabel(settings.data?.aiAccessMode)} />
            </View>
          </Menu>
          <AccountRow label={MEMORIES_COPY.title} value={memoryCount(memories.data)} onPress={onMemories} />
        </SettingsGroup>
      </View>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  profile: { alignItems: 'center', gap: theme.spacing[2], paddingTop: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[1] },
  name: { marginTop: ACCOUNT_PAGE_LAYOUT.nameMarginTop },
  firstGroup: { paddingHorizontal: theme.spacing[5], marginTop: ACCOUNT_PAGE_LAYOUT.firstGroupMarginTop },
  group: { paddingHorizontal: theme.spacing[5] },
}))

export default AccountPage
