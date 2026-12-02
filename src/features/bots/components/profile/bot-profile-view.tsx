import { router } from 'expo-router'
import { Platform, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { SettingsGroup, TopBar, XlBoardChrome } from '@/shared/components'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import { useBot, useBotProfile, useBotSchedules, useBots } from '../../api/hooks'
import { useBotProfileOpen } from '../../hooks'
import type { BotProfileViewProps } from '../../types'
import { botColorOf, companyNames, profileGroups } from '../../utils'
import BotProfileFailed from './bot-profile-failed'
import BotProfileHead from './bot-profile-head'
import BotProfileLoading from './bot-profile-loading'
import BotProfileRow from './bot-profile-row'

const BotProfileView = ({ address }: BotProfileViewProps) => {
  const profile = useBotProfile(address)
  const listed = useBot(address)
  const companies = companyNames(useBots().data)
  const schedules = useBotSchedules(profile.data?.bot.id)
  const { open, setMuted } = useBotProfileOpen(profile.data)
  const xl = useXlBoardText()
  if (profile.isLoading) return <BotProfileLoading />
  if (profile.isError || !profile.data) return <BotProfileFailed bot={listed.data} onRetry={() => void profile.refetch()} />
  const { bot, posting } = profile.data
  const groups = profileGroups({
    kind: bot.kind,
    posting: posting && { deadline: posting.deadline },
    fitScore: profile.data.fitScore,
    materialCount: profile.data.materialCount,
    companyCount: companies.length,
    allowedCount: profile.data.allowedSites?.length,
    scheduleCount: schedules.data?.length ?? null,
  })
  return (
    <XlBoardChrome>
      <View style={styles.screen}>
        <TopBar back={{ circle: true }} variant={Platform.OS === 'ios' ? 'tall' : 'default'} onBack={() => router.back()} />
        <ScrollView contentContainerStyle={styles.content}>
          <BotProfileHead name={bot.name} color={botColorOf(bot)} sub={posting?.title} />
          {groups.map((group, index) => (
            <View key={group.map((row) => row.id).join('-')} style={[styles.group, index > 0 && styles.groupGap]}>
              <SettingsGroup>
                {group.map((row) => (
                  <BotProfileRow key={row.id} row={row} bot={bot} hasPosting={!!posting} xl={xl} onOpen={open} onMute={(muted) => setMuted(bot, muted)} />
                ))}
              </SettingsGroup>
            </View>
          ))}
        </ScrollView>
      </View>
    </XlBoardChrome>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingBottom: theme.spacing[6] },
  group: { marginHorizontal: theme.spacing[5], marginTop: 0 },
  groupGap: { marginTop: theme.spacing[3] },
}))

export default BotProfileView
