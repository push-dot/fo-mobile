import { router } from 'expo-router'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text, TopBar } from '@/shared/components'
import { LOAD_ERROR_BODY, PROFILE_ERROR_TITLE, RETRY_LABEL, BOT_PROFILE_FAILED_LAYOUT } from '../../constants'
import type { BotProfileFailedProps } from '../../types'
import { botColorOf } from '../../utils'
import BotProfileHead from './bot-profile-head'

const BotProfileFailed = ({ bot, onRetry }: BotProfileFailedProps) => (
  <View style={styles.screen}>
    <TopBar back={{ circle: true }} variant={Platform.OS === 'ios' ? 'tall' : 'default'} onBack={() => router.back()} />
    {bot ? <BotProfileHead name={bot.name} color={botColorOf(bot)} /> : null}
    <View accessibilityRole="alert" style={styles.failed}>
      <Text v="h3" accessibilityRole="header" style={styles.center}>
        {PROFILE_ERROR_TITLE}
      </Text>
      <Text v="b2" color="t3" style={styles.center}>
        {LOAD_ERROR_BODY}
      </Text>
      <Button label={RETRY_LABEL} variant="secondary" size="sm" onPress={onRetry} style={styles.retry} />
    </View>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  failed: { alignItems: 'center', gap: theme.spacing[2], paddingHorizontal: BOT_PROFILE_FAILED_LAYOUT.failedPaddingHorizontal, paddingTop: theme.spacing[6] },
  center: { textAlign: 'center' },
  retry: { marginTop: theme.spacing[3] },
}))

export default BotProfileFailed
